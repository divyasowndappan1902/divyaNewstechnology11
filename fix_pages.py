import os
import glob
import re

html_files = glob.glob('*.html')

ticker_html = """
    <!-- Breaking News Ticker -->
    <div
        style="position: fixed; top: 70px; width: 100%; background: rgba(0, 242, 254, 0.1); backdrop-filter: blur(5px); z-index: 900; overflow: hidden; height: 35px; display: flex; align-items: center;">
        <div
            style="background: var(--accent-color); color: #000; padding: 0 20px; font-weight: 800; font-size: 0.75rem; height: 100%; display: flex; align-items: center; z-index: 2;">
            BREAKING PULSE</div>
        <div
            style="white-space: nowrap; animation: ticker 30s linear infinite; font-size: 0.8rem; color: #fff; padding-left: 20px;">
            &nbsp;•&nbsp; NASA's Lunar Mesh Network enters Phase 2 testing &nbsp;•&nbsp; NVIDIA announces "Hyperion"
            architecture for 2027 &nbsp;•&nbsp; Global Quantum Standard finalized &nbsp;•&nbsp; Commercial fusion plant
            achieve ignition &nbsp;•&nbsp; EtherNode reaches 50M users &nbsp;•&nbsp; Silicon-Nitride chips show 40%
            efficiency boost &nbsp;•&nbsp;
        </div>
    </div>"""

# For index and news we can regex remove their ticker
old_ticker_pattern1 = re.compile(r'<!-- Breaking News Ticker.*?</div>\s*</div>', re.DOTALL)
old_ticker_pattern2 = re.compile(r'<style>\s*@keyframes ticker \{.*?\}\s*</style>', re.DOTALL)

for file in html_files:
    if file == '404.html': continue
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # Remove extra closing section found in index.html specifically
    content = content.replace('</section>\n\n    </section>', '</section>')

    # Remove inline style for ticker
    content = old_ticker_pattern2.sub('', content)

    # Replace / inject ticker
    if '<!-- Breaking News Ticker' in content:
        content = old_ticker_pattern1.sub(ticker_html, content)
    else:
        # inject after nav
        nav_end = content.find('</nav>')
        if nav_end != -1:
            insert_pos = nav_end + len('</nav>')
            content = content[:insert_pos] + "\n" + ticker_html + content[insert_pos:]

    # Fix alignment top margin for not-index files.
    if file != 'index.html' and file != 'index2.html':
        content = re.sub(r'style="margin-top:\s*100px;"', r'style="margin-top: 130px;"', content)
        content = re.sub(r'style="margin-top:\s*80px;"', r'style="margin-top: 130px;"', content)
    else:
        # For index, breaking pulse is right under nav, meaning hero section overlaps.
        # But hero section has min-height: 100vh so it's fine.
        # Ensure hero style is updated to have padding-top if nav + ticker covers it
        if '<section class="hero"' in content and 'padding-top: 105px;' not in content:
            content = content.replace('<section class="hero"', '<section class="hero" style="padding-top: 105px;"')

    # Re-saving the file
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)
