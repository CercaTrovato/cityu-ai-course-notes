"""Keep generated links portable after draw.io resolves relative links against its app URL."""
from pathlib import Path
import re,sys
R=Path('D:/Knowledge-Base/01-CityU-Courses');sys.path.insert(0,str(R/'_meta/tools'));from safe_write import atomic_write
p=Path(sys.argv[1]);t=p.read_text(encoding='utf-8')
t,n=re.subn(r'((?:xlink:)?href=")[^"]*index\.html#((?:point-|chapter-)[^"]+)(")',r'\1index.html#\2\3',t)
assert n==59,(p,n)
atomic_write(str(p),t)
print('portable map links:',n)
