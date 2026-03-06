import os
import glob
import re

html_files = glob.glob('*.html')

old_label = r'<div\s*style="background:\s*var\(--accent-color\);\s*color:\s*#000;\s*padding:\s*0\s*20px;\s*font-weight:\s*800;\s*font-size:\s*0\.75rem;\s*height:\s*100%;\s*display:\s*flex;\s*align-items:\s*center;\s*z-index:\s*2;">\s*BREAKING PULSE</div>'
new_label = r'<div style="color: var(--accent-color); padding: 0 20px; font-weight: 800; font-size: 0.75rem; height: 100%; display: flex; align-items: center; z-index: 2; white-space: nowrap;">BREAKING PULSE</div>'

for f_name in html_files:
    if f_name == '404.html': continue
    
    with open(f_name, 'r', encoding='utf-8') as f:
        content = f.read()
        
    new_content = re.sub(old_label, new_label, content)
    
    with open(f_name, 'w', encoding='utf-8') as f:
        f.write(new_content)
