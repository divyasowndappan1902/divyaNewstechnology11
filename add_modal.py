import os

html_file_path = 'index2.html'
css_file_path = 'styles.css'

with open(html_file_path, 'r', encoding='utf-8') as f:
    html_content = f.read()

# The modal HTML
modal_html = """
    <!-- Custom Modal -->
    <div id="customAuthModal" class="custom-modal-overlay" style="display: none;">
        <div class="custom-modal-card">
            
            <!-- Close Button -->
            <button class="custom-modal-close" onclick="closeAuthModal()">✖</button>
            
            <!-- Top Gradient Area -->
            <div class="custom-modal-header">
                <div class="custom-modal-tabs">
                    <button class="custom-tab-btn inactive">Sign In</button>
                    <button class="custom-tab-btn active">Sign Up</button>
                </div>
            </div>
            
            <!-- Modal Body -->
            <div class="custom-modal-body">
                <h2 class="custom-modal-title">Create Account</h2>
                
                <form class="custom-modal-form" onsubmit="event.preventDefault(); closeAuthModal();">
                    <div class="custom-input-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="" required>
                    </div>
                    <div class="custom-input-group">
                        <label>Email</label>
                        <input type="email" placeholder="" required>
                    </div>
                    <div class="custom-input-group">
                        <label>Password</label>
                        <input type="password" placeholder="" required>
                    </div>
                    <div class="custom-input-group">
                        <label>Confirm Password</label>
                        <input type="password" placeholder="" required>
                    </div>
                    
                    <button type="submit" class="custom-submit-btn">Create Account</button>
                </form>
                
                <p class="custom-modal-footer">Already have an account? <span>Sign in here</span></p>
            </div>
        </div>
    </div>
    
    <script>
        function openAuthModal(e) {
            e.preventDefault();
            document.getElementById('customAuthModal').style.display = 'flex';
        }
        function closeAuthModal() {
            document.getElementById('customAuthModal').style.display = 'none';
        }
        
        // Close on outside click
        window.addEventListener('click', function(e) {
            let modal = document.getElementById('customAuthModal');
            if (e.target == modal) {
                modal.style.display = 'none';
            }
        });
    </script>
"""

# Inject into HTML before </body> if not already there
if 'id="customAuthModal"' not in html_content:
    html_content = html_content.replace('</body>', modal_html + '\n</body>')

# Change Sign In button in HTML to trigger modal
import re
# Find the specific login button: <a href="login.html" ...>Sign\n                In</a>
# We'll just replace 'href="login.html"' with 'href="#" onclick="openAuthModal(event)"'
# for the one in the nav
html_content = re.sub(r'href="login.html"([^>]*)>', r'href="#" onclick="openAuthModal(event)"\1>', html_content)


with open(html_file_path, 'w', encoding='utf-8') as f:
    f.write(html_content)

# Add CSS
with open(css_file_path, 'r', encoding='utf-8') as f:
    css_content = f.read()

modal_css = """
/* Custom Modal Styles */
.custom-modal-overlay {
    position: fixed;
    top: 0; left: 0; width: 100vw; height: 100vh;
    background: rgba(0,0,0,0.6);
    z-index: 9999;
    display: flex;
    justify-content: center;
    align-items: center;
    font-family: 'Outfit', sans-serif;
}

.custom-modal-card {
    background: #fffbfa;
    border-radius: 20px;
    width: 400px;
    max-width: 90%;
    position: relative;
    box-shadow: 0 15px 40px rgba(0,0,0,0.2);
    overflow: hidden;
}

.custom-modal-close {
    position: absolute;
    top: 15px;
    right: 15px;
    background: transparent;
    border: 1px solid #ff7142;
    color: #ff7142;
    border-radius: 50%;
    width: 25px;
    height: 25px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 10px;
    cursor: pointer;
    z-index: 10;
}

.custom-modal-header {
    background: linear-gradient(180deg, #ffe5dc 0%, #fffbfa 100%);
    padding: 30px 20px 20px 20px;
    display: flex;
    justify-content: center;
}

.custom-modal-tabs {
    display: flex;
    width: 250px;
    justify-content: space-between;
    align-items: center;
}

.custom-tab-btn {
    border: none;
    font-family: inherit;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    background: transparent;
    padding: 8px 30px;
    border-radius: 10px;
}

.custom-tab-btn.inactive {
    color: #888;
}

.custom-tab-btn.active {
    background: #ff7142;
    color: #fff;
    box-shadow: 0 5px 15px rgba(255,113,66,0.3);
    border: 2px solid #222; /* from the screenshot it has a black border */
}

.custom-modal-body {
    padding: 10px 40px 40px 40px;
    text-align: center;
}

.custom-modal-title {
    color: #ff7142;
    font-size: 26px;
    font-weight: 800;
    margin-bottom: 25px;
}

.custom-modal-form {
    text-align: left;
}

.custom-input-group {
    margin-bottom: 12px;
}

.custom-input-group label {
    display: block;
    font-size: 13px;
    color: #444;
    font-weight: 600;
    margin-bottom: 5px;
}

.custom-input-group input {
    width: 100%;
    border: 2px solid #ffd5c4;
    border-radius: 10px;
    padding: 10px 12px;
    font-family: inherit;
    font-size: 14px;
    background: #fff;
    color: #333;
    outline: none;
    transition: 0.2s;
}

.custom-input-group input:focus {
    border-color: #ff7142;
}

.custom-submit-btn {
    width: 100%;
    background: #ff7142;
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 14px;
    font-size: 16px;
    font-weight: 700;
    margin-top: 20px;
    cursor: pointer;
    box-shadow: 0 5px 15px rgba(255,113,66,0.2);
}

.custom-modal-footer {
    margin-top: 20px;
    font-size: 13px;
    color: #888;
}

.custom-modal-footer span {
    color: #ff7142;
    font-weight: 600;
    cursor: pointer;
}
"""

if '.custom-modal-overlay' not in css_content:
    with open(css_file_path, 'a', encoding='utf-8') as f:
        f.write('\n' + modal_css)

print("Modal added.")
