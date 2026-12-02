export const DARK_THEMES = ['dark', 'synthwave', 'business', 'halloween', 'forest', 'black', 'luxury', 'dracula', 'night', 'coffee', 'dim', 'sunset']

export const syncThemeColor = () => {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--color-base-100').trim()
  const ctx = document.createElement('canvas').getContext('2d')
  if (!value || !ctx) return
  ctx.fillStyle = value
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  const color = `rgb(${r}, ${g}, ${b})`
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute('content', color))
}

export const headInitScript = `(function(){var d=document.documentElement;try{var s=localStorage.getItem('theme'),t=s||d.getAttribute('data-theme')||'light';d.setAttribute('data-theme',t);if(${JSON.stringify(DARK_THEMES)}.indexOf(t)>-1)d.classList.add('dark');if(s){var v=getComputedStyle(d).getPropertyValue('--color-base-100').trim(),c=document.createElement('canvas').getContext('2d');if(v&&c){c.fillStyle=v;c.fillRect(0,0,1,1);var p=c.getImageData(0,0,1,1).data,m=document.createElement('meta');m.name='theme-color';m.content='rgb('+p[0]+', '+p[1]+', '+p[2]+')';document.head.appendChild(m)}}}catch(e){}if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('motion-pending');setTimeout(function(){if(d.classList.contains('motion-pending')){d.classList.remove('motion-pending');d.classList.add('motion-revealed')}},3000)}})()`
