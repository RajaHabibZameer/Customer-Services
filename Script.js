  document.addEventListener('DOMContentLoaded', function() {
            const questions = [
                "Any reminder brought back feelings about it",
                "I had trouble staying asleep",
                "Other things kept making me think about it",
                "I felt irritable and angry",
                "I avoided letting myself get upset when I thought about it or was reminded of it",
                "I thought about it when I didn't mean to",
                "I felt as if it hadn't happened or wasn't real",
                "I stayed away from reminders of it",
                "Pictures about it popped into my mind",
                "I was jumpy and easily startled",
                "I tried not to think about it",
                "I was aware that I still had a lot of feelings about it, but I didn't deal with them",
                "My feelings about it were kind of numb",
                "I found myself acting or feeling like I was back at that time",
                "I had trouble falling asleep",
                "I had waves of strong feelings about it",
                "I tried to remove it from my memory",
                "I had trouble concentrating",
                "Reminders of it caused me to have physical reactions (sweating, trouble breathing, nausea, pounding heart)",
                "I had dreams about it",
                "I felt watchful and on-guard",
                "I tried not to talk about it"
            ];

            const form = document.getElementById('iesrForm');
            const mobileContainer = document.getElementById('mobileQuestionsContainer');
            const resultDiv = document.getElementById('result');
            const progressBar = document.getElementById('progress-bar');
            const progressPercent = document.getElementById('progress-percent');
            const submitBtn = document.getElementById('submitBtn');

            // Create desktop question rows
            questions.forEach((q, index) => {
                const qNum = index + 1;
                const row = document.createElement('div');
                row.className = 'question-row';
                row.id = `desktop-q${qNum}`;
                
                row.innerHTML = `
                    <div class="question-text">${qNum}. ${q}</div>
                    <div class="option-cell">
                        <label class="option-label"><input type="radio" name="q${qNum}" value="0" required><span>0</span></label>
                    </div>
                    <div class="option-cell">
                        <label class="option-label"><input type="radio" name="q${qNum}" value="1"><span>1</span></label>
                    </div>
                    <div class="option-cell">
                        <label class="option-label"><input type="radio" name="q${qNum}" value="2"><span>2</span></label>
                    </div>
                    <div class="option-cell">
                        <label class="option-label"><input type="radio" name="q${qNum}" value="3"><span>3</span></label>
                    </div>
                    <div class="option-cell">
                        <label class="option-label"><input type="radio" name="q${qNum}" value="4"><span>4</span></label>
                    </div>
                `;
                
                form.appendChild(row);
            });

            // Create mobile question cards
            questions.forEach((q, index) => {
                const qNum = index + 1;
                const card = document.createElement('div');
                card.className = 'mobile-question-card';
                card.id = `mobile-q${qNum}`;
                
                card.innerHTML = `
                    <div class="mobile-question-text">${qNum}. ${q}</div>
                    <div class="mobile-options">
                        <label class="mobile-option-label">
                            <input type="radio" name="q${qNum}" value="0" required>
                            <span>0 - Not at all</span>
                        </label>
                        <label class="mobile-option-label">
                            <input type="radio" name="q${qNum}" value="1">
                            <span>1 - A little bit</span>
                        </label>
                        <label class="mobile-option-label">
                            <input type="radio" name="q${qNum}" value="2">
                            <span>2 - Moderately</span>
                        </label>
                        <label class="mobile-option-label">
                            <input type="radio" name="q${qNum}" value="3">
                            <span>3 - Quite a bit</span>
                        </label>
                        <label class="mobile-option-label">
                            <input type="radio" name="q${qNum}" value="4">
                            <span>4 - Extremely</span>
                        </label>
                    </div>
                `;
                
                mobileContainer.appendChild(card);
            });

            // Update progress bar as user answers questions
            function updateProgress() {
                let answered = 0;
                for (let i = 1; i <= 22; i++) {
                    const radios = document.getElementsByName('q' + i);
                    for (let r of radios) {
                        if (r.checked) {
                            answered++;
                            break;
                        }
                    }
                }
                
                const percent = Math.round((answered / 22) * 100);
                progressBar.style.width = percent + '%';
                progressPercent.textContent = percent + '%';
            }

            // Add event listeners to all radio buttons
            document.querySelectorAll('input[type="radio"]').forEach(radio => {
                radio.addEventListener('change', updateProgress);
            });

            // Handle form submission
            submitBtn.onclick = function() {
                let total = 0;
                let answered = 0;
                let data = {};

                for (let i = 1; i <= 22; i++) {
                    const radios = document.getElementsByName('q' + i);
                    let answeredThis = false;
                    for (let r of radios) {
                        if (r.checked) {
                            total += parseInt(r.value);
                            answered++;
                            data['q' + i] = parseInt(r.value);
                            answeredThis = true;
                            break;
                        }
                    }
                    if (!answeredThis) {
                        resultDiv.innerHTML = `<i class="fas fa-exclamation-triangle"></i> Please answer all questions before submitting.`;
                        resultDiv.style.display = 'block';
                        resultDiv.style.borderLeftColor = '#ffc107';
                        resultDiv.scrollIntoView({ behavior: 'smooth' });
                        return;
                    }
                }

                // Calculate subscale scores
                const intrusion = data.q1 + data.q2 + data.q3 + data.q6 + data.q9 + data.q14 + data.q16 + data.q20;
                const avoidance = data.q5 + data.q7 + data.q8 + data.q11 + data.q12 + data.q13 + data.q17 + data.q22;
                const hyperarousal = data.q4 + data.q10 + data.q15 + data.q18 + data.q19 + data.q21;
                
                // Determine severity level
                let severity = '';
                let severityColor = '';
                
                if (total <= 23) {
                    severity = 'Minimal impact';
                    severityColor = '#4caf50';
                } else if (total <= 32) {
                    severity = 'Mild impact';
                    severityColor = '#8bc34a';
                } else if (total <= 37) {
                    severity = 'Moderate impact';
                    severityColor = '#ffc107';
                } else {
                    severity = 'Severe impact';
                    severityColor = '#f44336';
                }

                resultDiv.innerHTML = `
                    <h3><i class="fas fa-chart-bar"></i> Assessment Results</h3>
                    <p>Total IES-R Score: <strong>${total}/88</strong></p>
                    <p>Severity: <strong style="color:${severityColor}">${severity}</strong></p>
                    
                    <div class="score-info">
                        <p><strong>Subscale Scores:</strong></p>
                        <p>Intrusion: ${intrusion}/32 (Items 1, 2, 3, 6, 9, 14, 16, 20)</p>
                        <p>Avoidance: ${avoidance}/32 (Items 5, 7, 8, 11, 12, 13, 17, 22)</p>
                        <p>Hyperarousal: ${hyperarousal}/24 (Items 4, 10, 15, 18, 19, 21)</p>
                    </div>
                    
                    <p><small>Note: This assessment is for informational purposes only and is not a substitute for professional evaluation.</small></p>
                `;
                
                resultDiv.style.display = 'block';
                resultDiv.style.borderLeftColor = severityColor;

                // Scroll to results
                resultDiv.scrollIntoView({ behavior: 'smooth' });

                // Send data to webhook (replace with your actual webhook URL)
                
                fetch('https://rajahabib.app.n8n.cloud/webhook-test/medical-from', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({score: total, answers: data, subscales: {intrusion, avoidance, hyperarousal}})
                })
                .then(res => res.json())
                .then(response => console.log('Webhook response:', response))
                .catch(err => console.error('Webhook error:', err));
                
            };

            // Handle window resize to adjust layout
            function handleResize() {
                // Show/hide appropriate layout based on screen size
                const isMobile = window.innerWidth <= 768;
                
                if (isMobile) {
                    form.style.display = 'none';
                    mobileContainer.style.display = 'block';
                } else {
                    form.style.display = 'block';
                    mobileContainer.style.display = 'none';
                }
            }

            // Initial call to set correct layout
            handleResize();
            
            // Add resize listener
            window.addEventListener('resize', handleResize);
            
            // Add floating shapes
            function createFloatingShapes() {
                const shapesContainer = document.querySelector('.floating-shapes');
                for (let i = 0; i < 8; i++) {
                    const shape = document.createElement('div');
                    shape.className = 'shape';
                    const size = Math.random() * 100 + 50;
                    shape.style.width = `${size}px`;
                    shape.style.height = `${size}px`;
                    shape.style.top = `${Math.random() * 100}%`;
                    shape.style.left = `${Math.random() * 100}%`;
                    shape.style.animationDelay = `${Math.random() * 10}s`;
                    shape.style.opacity = `${Math.random() * 0.1 + 0.05}`;
                    shapesContainer.appendChild(shape);
                }
            }
            
            createFloatingShapes();
        });