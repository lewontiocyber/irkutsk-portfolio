export class DeepLink {
  constructor(config,onData,onReady,fail){
    this.onData=onData;this.fail=fail;this.channels=new Map();this.ref=0;
    this.ws=new WebSocket(config.supabaseUrl.replace(/^https:/,'wss:')+'/realtime/v1/websocket?apikey='+encodeURIComponent(config.supabaseAnonKey)+'&vsn=1.0.0');
    this.ws.onopen=onReady;
    this.ws.onmessage=e=>{
      let p;try{p=JSON.parse(e.data)}catch{return}
      const ch=this.channels.get(p.topic);
      if(!ch)return;
      if(p.event==='phx_reply'&&p.ref===ch.ref){
        if(p.payload.status!=='ok')return fail();
        ch.live=true;ch.ready();
      }else if(p.event==='broadcast'&&p.payload?.event==='game'&&ch.live){
        const msg=p.payload.payload;
        if(msg&&typeof msg==='object')this.onData(ch.id,msg);
      }else if(['phx_error','phx_close'].includes(p.event))fail();
    };
    this.ws.onclose=fail;
    this.beat=setInterval(()=>this.write('phoenix','heartbeat',{}),18000);
  }
  write(topic,event,payload){
    if(this.ws.readyState!==1)return;
    const ref=String(++this.ref);
    this.ws.send(JSON.stringify({topic,event,payload,ref}));return ref;
  }
  join(id,ready){
    const topic='realtime:deep7-'+id;
    const ref=this.write(topic,'phx_join',{config:{broadcast:{self:false,ack:false},presence:{key:''},postgres_changes:[]}});
    this.channels.set(topic,{id,ref,ready});
  }
  leave(id){
    const topic='realtime:deep7-'+id;
    this.channels.delete(topic);this.write(topic,'phx_leave',{});
  }
  send(id,payload){
    const topic='realtime:deep7-'+id;
    if(this.channels.get(topic)?.live)this.write(topic,'broadcast',{event:'game',payload});
  }
  close(){
    clearInterval(this.beat);this.ws.onclose=this.ws.onmessage=this.ws.onopen=null;this.ws.close();
  }
}
