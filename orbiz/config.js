// Настройки Orbiz Library для GitHub Pages.
// Впишите адрес проекта Supabase и публичный anon-ключ (Supabase → Project Settings → API).
// anon-ключ публичный, его можно держать в открытом коде. service_role-ключ сюда НЕ вставлять!
window.ORBIZ_CONFIG = {
  supabaseUrl: 'https://foltgunhvaapabducmul.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZvbHRndW5odmFhcGFiZHVjbXVsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyODMzNTAsImV4cCI6MjExMjg1OTM1MH0.3OcjVA5DHUD1Te8FYtuqRvrgmHEnQJ4mke-luCSa4mk',
  // Необязательно: адрес Edge Function. Пусто = <supabaseUrl>/functions/v1/orbiz-library
  functionsUrl: '',
  bucket: 'orbiz-library'
};
