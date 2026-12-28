"""Run with python + Playwright and system Chromium. No runtime dependencies."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from pathlib import Path
from threading import Thread
from shutil import which
import sys
from playwright.sync_api import sync_playwright


class Static(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(page, game):
    page.evaluate("""async game => {
      const data = game==='fpv'?orbizVehicleExample:game==='alpine'?alpineExample:
        await (await fetch(game==='below'?'Below.orbiz':'../examples/exile.orbiz')).json();
      openProject(validated(data));
      selectWorldMode('scene');
      if(game==='exile')p.sprites[0].scripts[0].find(b=>b.type==='exileWorld').params.intro='off';
      const group=primitive('group','Test group',2,1,-1,[1,1,1],'#111111');
      const marker=primitive('box','Marker',3,4,-3,[2,3,4],'#ffee00');
      marker.world.parent=group.id;
      marker.modelYaw=43;
      p.sprites.push(group,marker);selected=marker.id;changed();worldSelect(marker.id,false);
    }""", game)
    for key, mode in [('e', 'rotate'), ('r', 'scale'), ('w', 'translate')]:
        page.keyboard.press(key)
        assert page.evaluate('worldView.gizmo.mode') == mode
    page.evaluate("""async () => {
      if(!kitGrid.enabled)$('kitSnap').click();
      if(!worldView.gizmo.translationSnap||!worldView.gizmo.rotationSnap||!worldView.gizmo.scaleSnap)
        throw Error('Snap was not configured');
      const marker=actor();
      const sliders=document.querySelectorAll('.scene-appearance input');
      for(const [i,input] of sliders.entries()){
        input.value=['#cc55bb',.23,.51,'#330033'][i];
        input.dispatchEvent(new Event('input'));
        input.dispatchEvent(new Event('change'));
      }
      await OrbizModelBrowser.replace('model-people-runner',marker);
      const view=editorView(),node=view.nodes.get(marker.id);
      await node.loading;editorView();
      let mat;
      node.skinRoot.traverse(o=>{if(o.isMesh)mat=o.material});
      if(mat.roughness!==.23||mat.metalness!==.51||mat.emissive.getHexString()!=='330033')
        throw Error('GLB finish');
      const copy=validated(snapshot()).sprites.at(-1),live=playSnapshot().sprites.at(-1);
      if(!copy.world.parent||copy.world.emission!=='#330033'||copy.asset!==marker.asset||
         live.x!==60||live.y!==60||live.modelDepth!==-48||Math.abs(live.modelYaw-43)>.001||
         live.world.scale.join()!=='2,3,4')throw Error('Transform round trip');
      $('run').click();
    }""")
    print("Starting", game,flush=True)
    frame = page
    if game == 'below':
        page.wait_for_function('worldView.playing && !!worldView.flow')
        assert page.evaluate('worldView.nodes.get(selected).root.position.x') == 5
    else:
        page.wait_for_selector('dialog.vehicle-preview iframe', state='attached')
        frame = page.frames[-1]
        selector = {'fpv':'#free', 'alpine':'#go', 'exile':'#exSolo'}[game]
        frame.wait_for_selector(selector, state='attached', timeout=90000)
        if game == 'exile':
            frame.evaluate("document.querySelector('#exSolo').click();document.querySelector('#btnCreateWorld').click()")
            frame.wait_for_selector('#crDone')
            frame.evaluate("document.querySelector('#crDone').click()")
        else:
            frame.wait_for_function('!!window.orbizEditor')
            assert frame.evaluate("Array.from(orbizEditor.objects.values()).at(-1).x") == 60
            frame.wait_for_function("() => !document.querySelector('#free, #go').disabled")
            frame.wait_for_timeout(800)
            print(frame.evaluate("s=>{document.querySelector(s).click();return document.body.innerText.slice(0,120)}",selector),flush=True)
            frame.wait_for_function("!document.querySelector('#hud').hidden",timeout=30000)
    print('Playing',game,flush=True)
    fps=frame.evaluate("""()=>new Promise(resolve=>{
      let start,n=0;
      requestAnimationFrame(function tick(t){
        start??=t;
        if(++n>=31||t-start>=4000)resolve(Math.round(1000*(n-1)/(t-start)*10)/10);
        else requestAnimationFrame(tick);
      });
    })""")
    print(game, fps, 'FPS', flush=True)
    page.evaluate("document.querySelector('dialog.vehicle-preview')?.close();$('stop').click()")
    assert page.evaluate("actor().x===36 && actor().world.scale.join()==='2,3,4'")


with ThreadingHTTPServer(('127.0.0.1',0),partial(Static,directory=Path(__file__).resolve().parents[2])) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=which('chromium'),args=['--enable-unsafe-swiftshader'])
    failures=[]
    for mobile in [False,True]:
        for game in sys.argv[1:] or ['below','fpv','exile','alpine']:
            page=browser.new_page(viewport=dict(width=390,height=844) if mobile else dict(width=1024,height=710),
                                  is_mobile=mobile,has_touch=mobile,device_scale_factor=.5)
            page.on('pageerror',lambda e: (print(e.stack[:190], flush=True),failures.append(str(e)[:250])))
            page.on('console',lambda msg: failures.append(msg.text[:250]) if msg.type=='error' else None)
            page.on('response',lambda r: failures.append((r.status,r.url[:150])) if r.status>=400 else None)
            page.goto(f'http://127.0.0.1:{server.server_port}/orbiz/engine/')
            page.evaluate("displayOptions.quality='low';displayOptions.fps=30")
            print(page.viewport_size,flush=True)
            check(page,game)
            assert not failures, failures[:5]
            page.close()
    browser.close()
    server.shutdown()
