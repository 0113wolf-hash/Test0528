// ====== Time Calculator Logic ======
const hoursSlider = document.getElementById('hours-slider');
const hoursVal = document.getElementById('hours-val');
const monthlyWasted = document.getElementById('monthly-wasted');
const monthlySaved = document.getElementById('monthly-saved');

const updateCalculator = () => {
    const hours = parseInt(hoursSlider.value);
    hoursVal.textContent = hours;
    
    // Assume 20 working days per month
    const wasted = hours * 20;
    // Assume Agent saves 90% of the repetitive time
    const saved = Math.round(wasted * 0.9);
    
    monthlyWasted.textContent = wasted;
    monthlySaved.textContent = saved;
};

hoursSlider.addEventListener('input', updateCalculator);

// ====== 3D Tilt Effect ======
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
});

// ====== Simulator Logic ======
const workflows = {
    accountant: [
        { name: '發票辨識', log: '🧠 啟動 OCR 擷取發票統編與金額...' },
        { name: '分類登帳', log: '🧠 交叉比對 ERP 系統，自動拋轉會計科目...' },
        { name: '異常偵測', log: '🧠 檢查金額異常或重複報帳紀錄...' },
        { name: '產出報表', log: '🧠 結算本月憑證，生成自動化財報。' }
    ],
    lawyer: [
        { name: '合約解析', log: '🧠 讀取合約條文，進行 NLP 語意分析...' },
        { name: '風險標記', log: '🧠 對比過往判例，標記高風險賠償條款...' },
        { name: '法規校驗', log: '🧠 校驗是否符合 2026 最新勞基法規...' },
        { name: '修訂建議', log: '🧠 生成合約修正批註與建議。' }
    ],
    researcher: [
        { name: '文獻檢索', log: '🧠 爬取 arXiv 與 PubMed 最新相關論文...' },
        { name: '交叉比對', log: '🧠 萃取研究方法與實驗數據...' },
        { name: '圖表生成', log: '🧠 分析數據分佈，產生趨勢預測圖表...' },
        { name: '重點摘要', log: '🧠 聚合 50 篇論文，生成結構化摘要。' },
        { name: '引註排版', log: '🧠 格式化 APA 引用格式...' },
        { name: '抄襲檢查', log: '🧠 執行相似度比對引擎...' },
        { name: '翻譯校對', log: '🧠 多語系學術用語潤飾...' },
        { name: '匯出草稿', log: '🧠 輸出 Word/PDF 初稿。' }
    ],
    engineer: [
        { name: '需求討論', log: '🧠 PM Agent 解析需求，生成 Task 與架構...' },
        { name: '代碼編寫', log: '🧠 Engineer Agent 實作邏輯，套用 SOLID 原則...' },
        { name: '自動測試', log: '🧠 Inspector 檢查邊界條件，執行單元測試...' },
        { name: '驗證反饋', log: '🧠 Heavy User 模擬高併發壓力測試，回報結果。' }
    ]
};

let currentJob = 'accountant';
const jobBtns = document.querySelectorAll('.job-btn');
const nodesContainer = document.getElementById('workflow-nodes');
const consoleOutput = document.getElementById('console-output');
const startSimBtn = document.getElementById('start-sim-btn');
const resultCard = document.getElementById('result-card');
const resultJson = document.getElementById('result-json');
const laserParticle = document.getElementById('laser-particle');
const laserPath = document.getElementById('laser-path');
let simTimeout;

const renderNodes = () => {
    nodesContainer.innerHTML = '';
    const flow = workflows[currentJob];
    flow.forEach((step, index) => {
        const node = document.createElement('div');
        node.className = 'node';
        node.innerHTML = `
            ${step.name}
            <div class="micro-code">{ step: ${index + 1} }</div>
        `;
        nodesContainer.appendChild(node);
    });
    updateLaserPath();
};

const updateLaserPath = () => {
    // 簡單模擬一條貫穿節點的貝茲曲線
    const nodes = document.querySelectorAll('.node');
    if (nodes.length < 2) return;
    
    // SVG 座標系 (0,0) 到 (400,200)
    let d = `M 20 100 `;
    // 這邊簡化視覺，只是一條水平波動線
    d += `Q 200 80, 380 100`;
    laserPath.setAttribute('d', d);
};

jobBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        jobBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentJob = e.target.dataset.job;
        resetSimulator();
        renderNodes();
    });
});

const appendLog = (text, type = 'normal') => {
    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;
    entry.textContent = `[${new Date().toLocaleTimeString()}] ${text}`;
    consoleOutput.appendChild(entry);
    consoleOutput.scrollTop = consoleOutput.scrollHeight;
};

const resetSimulator = () => {
    clearTimeout(simTimeout);
    consoleOutput.innerHTML = '';
    resultCard.classList.add('hidden');
    document.querySelectorAll('.node').forEach(n => n.classList.remove('active'));
    laserParticle.setAttribute('cx', -10);
    laserParticle.setAttribute('cy', 100);
    startSimBtn.disabled = false;
    startSimBtn.innerHTML = '開始模擬 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 3l14 9-14 9V3z"/></svg>';
};

startSimBtn.addEventListener('click', () => {
    resetSimulator();
    startSimBtn.disabled = true;
    startSimBtn.textContent = '模擬運作中...';
    
    const flow = workflows[currentJob];
    const nodes = document.querySelectorAll('.node');
    let stepIndex = 0;
    
    appendLog(`啟動 ${currentJob} 協作流程...`);
    
    const runStep = () => {
        if (stepIndex < flow.length) {
            // Remove active from previous
            nodes.forEach(n => n.classList.remove('active'));
            // Set current active
            nodes[stepIndex].classList.add('active');
            
            // Move particle (simplified logic)
            const progress = (stepIndex / (flow.length - 1)) * 360 + 20;
            laserParticle.setAttribute('cx', progress);
            
            appendLog(flow[stepIndex].log, 'thinking');
            
            stepIndex++;
            simTimeout = setTimeout(runStep, 800); // 800ms per step
        } else {
            // Finish
            nodes.forEach(n => n.classList.remove('active'));
            appendLog(`✅ 流程執行完畢。`, 'normal');
            
            // Show Result after 1.5s
            simTimeout = setTimeout(() => {
                const mockResult = {
                    status: "success",
                    job: currentJob,
                    completedAt: new Date().toISOString(),
                    nodesProcessed: flow.length,
                    message: "All tasks orchestrated successfully."
                };
                resultJson.textContent = JSON.stringify(mockResult, null, 2);
                resultCard.classList.remove('hidden');
                
                startSimBtn.disabled = false;
                startSimBtn.innerHTML = '重新模擬 <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2v6h-6"/><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 2v6h6"/></svg>';
            }, 1500);
        }
    };
    
    simTimeout = setTimeout(runStep, 500);
});

// ====== Copy Prompt ======
document.getElementById('copy-btn').addEventListener('click', (e) => {
    const text = document.getElementById('prompt-code').textContent;
    navigator.clipboard.writeText(text).then(() => {
        const btn = e.currentTarget;
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '已複製! ✓';
        setTimeout(() => {
            btn.innerHTML = originalHtml;
        }, 2000);
    });
});

// Init
renderNodes();