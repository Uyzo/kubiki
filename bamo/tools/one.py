# одна страница для браузера: всё внутри
import re,sys
import os;D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','');rd=lambda f:open(D+f,encoding='utf-8').read()
h=rd('index.html');h=h.replace('<link rel="stylesheet" href="style.css">','<style>\n'+rd('style.css')+'</style>')
h=h.replace('<title>Bamo</title>','<title>Bamo</title>\n<meta name="claude:search" content="Bamo, a card game for four in the browser: match suits and numbers, drop combos, double the bank with Heat cards and be the first to run out of cards. One player sits against three computer players; coins, tables, wheel and looks are for play only.">')
h=h.replace('<script src="i18n.js"></script>','<script>window.HOT_INLINE=1</script>\n<script>\n'+re.sub(r'/\*READY\*/.*?/\*END\*/',"['ru','uz']",rd('i18n.js'))+'</script>\n<script>\n'+rd('lang/ru.js')+rd('lang/uz.js')+'</script>')
h=h.replace('<script src="../fb.js"></script>\n','')
h=re.sub(r'<script src="([a-z]+\.js)"></script>',lambda m:'<script>\n'+rd(m[1])+'</script>',h)
assert 'src="' not in h.split('<body>')[1].split('<script>')[0]
open(sys.argv[1],'w',encoding='utf-8').write(h);print(len(h))
