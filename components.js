// 비동기 시뮬레이션 제어 유틸리티
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

/* =========================================================================
 * 1. ALGO HEADER COMPONENT (MPA 네비게이션 적용)
 * ========================================================================= */
class AlgoHeader extends HTMLElement {
    connectedCallback() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        
        this.innerHTML = `
            <header class="border-b border-slate-800 bg-slate-950/80 backdrop-blur sticky top-0 z-50">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div class="flex items-center gap-2">
                        <span class="w-3 h-3 rounded-full bg-[#10B981] animate-pulse"></span>
                        <a href="index.html" class="font-bold text-lg tracking-wider text-white code-font">ALGORITHM_DECODE</a>
                    </div>
                    
                    <nav id="desktop-nav" class="hidden md:flex space-x-1">
                        <a href="index.html" class="nav-btn px-3 py-2 rounded-md text-sm font-medium transition-colors" data-page="index.html">소개</a>
                        <a href="pathfinder.html" class="nav-btn px-3 py-2 rounded-md text-sm font-medium transition-colors" data-page="pathfinder.html">배달 경로 최적화</a>
                        <a href="recommend.html" class="nav-btn px-3 py-2 rounded-md text-sm font-medium transition-colors" data-page="recommend.html">추천 알고리즘</a>
                        <a href="sort.html" class="nav-btn px-3 py-2 rounded-md text-sm font-medium transition-colors" data-page="sort.html">SNS 피드 정렬</a>
                        <a href="search.html" class="nav-btn px-3 py-2 rounded-md text-sm font-medium transition-colors" data-page="search.html">검색 엔진 비교</a>
                    </nav>
                </div>
            </header>
        `;

        // 현재 머물고 있는 파일 이름에 맞춰 액티브 디자인 렌더링
        this.querySelectorAll('.nav-btn').forEach(link => {
            if (link.getAttribute('data-page') === currentPath) {
                link.className = "nav-btn px-3 py-2 rounded-md text-sm font-semibold transition-colors text-[#10B981] bg-slate-900/80 border-b-2 border-[#10B981]";
            } else {
                link.className = "nav-btn px-3 py-2 rounded-md text-sm font-medium transition-colors text-slate-400 hover:text-white";
            }
        });
    }
}
customElements.define('algo-header', AlgoHeader);

/* =========================================================================
 * 2. ALGO HERO COMPONENT
 * ========================================================================= */
class AlgoHero extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <section class="text-center mb-12">
                <span class="text-xs font-semibold tracking-widest text-[#10B981] uppercase bg-[#10B981]/10 px-3 py-1 rounded-full">Interactive Concept Deck</span>
                <h1 class="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-4 tracking-tight leading-none">
                    보이지 않는 효율성:<br class="sm:hidden"><span class="text-[#10B981]">일상을 최적화하는 알고리즘</span>
                </h1>
                <p class="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
                    배달 노선, 추천 피드, 고속 검색 등 우리가 무심코 누리던 일상 서비스 속에 살아 숨 쉬는 알고리즘의 핵심 논리를 눈으로 직접 확인해 보세요.
                </p>
            </section>
        `;
    }
}
customElements.define('algo-hero', AlgoHero);

/* =========================================================================
 * 3. ALGO MOBILE NAV COMPONENT
 * ========================================================================= */
class AlgoMobileNav extends HTMLElement {
    connectedCallback() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        this.innerHTML = `
            <div class="md:hidden mb-6">
                <label for="mobile-nav" class="sr-only">메뉴 선택</label>
                <select id="mobile-nav" class="w-full bg-slate-900 border border-slate-800 text-[#10B981] py-2.5 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-[#10B981] font-medium">
                    <option value="index.html">소개 및 개요</option>
                    <option value="pathfinder.html">배달 최단 경로 탐색 (BFS/다익스트라)</option>
                    <option value="recommend.html">콘텐츠 추천 알고리즘 (코사인 유사도)</option>
                    <option value="sort.html">SNS 피드 정렬 (버블 정렬)</option>
                    <option value="search.html">데이터 검색 비교 (선형 vs 이진)</option>
                </select>
            </div>
        `;
        const select = this.querySelector('select');
        select.value = currentPath;
        select.addEventListener('change', (e) => {
            window.location.href = e.target.value;
        });
    }
}
customElements.define('algo-mobile-nav', AlgoMobileNav);

/* =========================================================================
 * 4. PATHFINDER COMPONENT (배달 최단 거리 탐색)
 * ========================================================================= */
class AlgoPathfinder extends HTMLElement {
    constructor() {
        super();
        this.gridState = [];
        this.GRID_SIZE = 10;
        this.currentTool = 'start';
        this.startCoord = [2, 2];
        this.endCoord = [7, 7];
        this.pathfinderRunning = false;
    }

    connectedCallback() {
        this.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-900/40 border border-slate-800 rounded-xl p-6 sm:p-8 backdrop-blur">
                <div class="lg:col-span-5 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-2 mb-3">
                            <span class="text-xs font-mono px-2 py-1 rounded bg-slate-800 text-slate-300">Graph Theory</span>
                            <span class="text-xs font-mono px-2 py-1 rounded bg-[#10B981]/20 text-[#10B981]">$O(V + E)$</span>
                        </div>
                        <h2 class="text-2xl font-bold text-white mb-4">배달 경로 최적화 (BFS)</h2>
                        <p class="text-slate-400 text-sm leading-relaxed mb-6">
                            배달원이 배달 요청을 받았을 때 목적지까지 장애물(도로 통제, 혼잡 구간)을 피해 가장 효율적으로 접근하는 원리입니다. 너비 우선 탐색(BFS)을 기반으로 현재 위치에서 인접한 모든 노드를 순차 탐색하여 최단 도달 경로를 찾아냅니다.
                        </p>
                    </div>
                    <div class="space-y-4 border-t border-slate-800 pt-6">
                        <div class="flex flex-wrap gap-2 text-xs">
                            <button id="tool-start" class="px-3 py-1.5 rounded-md bg-[#10B981] text-slate-950 font-bold flex items-center gap-1.5">출발지 설정</button>
                            <button id="tool-end" class="px-3 py-1.5 rounded-md bg-rose-500 text-white font-bold flex items-center gap-1.5 opacity-50">목적지 설정</button>
                            <button id="tool-wall" class="px-3 py-1.5 rounded-md bg-slate-700 text-slate-200 font-bold flex items-center gap-1.5 opacity-50">장애물 설치</button>
                        </div>
                        <div class="flex gap-2">
                            <button id="btn-run-path" class="flex-1 py-2.5 rounded-md bg-slate-800 hover:bg-[#10B981] hover:text-slate-950 transition-colors font-semibold text-sm">경로 탐색 시작</button>
                            <button id="btn-reset-path" class="px-4 py-2.5 rounded-md bg-slate-800 hover:bg-slate-700 transition-colors text-sm text-slate-400">초기화</button>
                        </div>
                    </div>
                </div>
                <div class="lg:col-span-7 flex flex-col items-center justify-center">
                    <div id="pathfinder-grid" class="grid grid-cols-10 gap-1 w-full max-w-md aspect-square bg-slate-950 p-2 rounded-lg border border-slate-800 select-none"></div>
                    <div class="mt-4 flex flex-wrap justify-center gap-4 text-xs text-slate-400">
                        <span class="flex items-center gap-1"><span class="w-3 h-3 bg-[#10B981] rounded-sm"></span> 출발지</span>
                        <span class="flex items-center gap-1"><span class="w-3 h-3 bg-rose-500 rounded-sm"></span> 목적지</span>
                        <span class="flex items-center gap-1"><span class="w-3 h-3 bg-slate-700 rounded-sm"></span> 장애물</span>
                        <span class="flex items-center gap-1"><span class="w-3 h-3 bg-slate-500/60 rounded-sm"></span> 탐색지역</span>
                        <span class="flex items-center gap-1"><span class="w-3 h-3 bg-amber-400 rounded-sm"></span> 최종 경로</span>
                    </div>
                </div>
            </div>
        `;
        this.querySelector('#tool-start').addEventListener('click', () => this.setTool('start'));
        this.querySelector('#tool-end').addEventListener('click', () => this.setTool('end'));
        this.querySelector('#tool-wall').addEventListener('click', () => this.setTool('wall'));
        this.querySelector('#btn-run-path').addEventListener('click', () => this.runPathfinder());
        this.querySelector('#btn-reset-path').addEventListener('click', () => this.resetPathfinder());
        this.resetPathfinder();
    }

    setTool(toolName) {
        this.currentTool = toolName;
        this.querySelectorAll('#tool-start, #tool-end, #tool-wall').forEach(btn => btn.classList.add('opacity-50'));
        this.querySelector(`#tool-${toolName}`).classList.remove('opacity-50');
    }

    renderPathGrid() {
        const container = this.querySelector('#pathfinder-grid');
        container.innerHTML = '';
        for (let r = 0; r < this.GRID_SIZE; r++) {
            for (let c = 0; c < this.GRID_SIZE; c++) {
                const cell = document.createElement('div');
                cell.className = "aspect-square rounded-sm flex items-center justify-center text-[10px] font-bold cursor-pointer border border-slate-900";
                if (r === this.startCoord[0] && c === this.startCoord[1]) {
                    cell.classList.add('bg-[#10B981]', 'text-slate-950'); cell.innerHTML = '출';
                } else if (r === this.endCoord[0] && c === this.endCoord[1]) {
                    cell.classList.add('bg-rose-500', 'text-white'); cell.innerHTML = '집';
                } else if (this.gridState[r]?.[c] === 'wall') cell.classList.add('bg-slate-700');
                else if (this.gridState[r]?.[c] === 'visited') cell.classList.add('bg-slate-500/60', 'text-slate-300');
                else if (this.gridState[r]?.[c] === 'path') cell.classList.add('bg-amber-400', 'text-slate-950');
                else cell.classList.add('bg-slate-900', 'hover:bg-slate-800');
                
                cell.addEventListener('mousedown', () => this.handleGridClick(r, c));
                container.appendChild(cell);
            }
        }
    }

    handleGridClick(r, c) {
        if (this.pathfinderRunning) return;
        if (this.currentTool === 'start') { if (r === this.endCoord[0] && c === this.endCoord[1]) return; this.startCoord = [r, c]; }
        else if (this.currentTool === 'end') { if (r === this.startCoord[0] && c === this.startCoord[1]) return; this.endCoord = [r, c]; }
        else if (this.currentTool === 'wall') {
            if ((r === this.startCoord[0] && c === this.startCoord[1]) || (r === this.endCoord[0] && c === this.endCoord[1])) return;
            this.gridState[r][c] = this.gridState[r][c] === 'wall' ? 'empty' : 'wall';
        }
        this.renderPathGrid();
    }

    resetPathfinder() {
        this.pathfinderRunning = false;
        this.gridState = Array.from({ length: this.GRID_SIZE }, () => Array(this.GRID_SIZE).fill('empty'));
        this.renderPathGrid();
    }

    async runPathfinder() {
        if (this.pathfinderRunning) return;
        this.pathfinderRunning = true;
        for (let r = 0; r < this.GRID_SIZE; r++) {
            for (let c = 0; c < this.GRID_SIZE; c++) {
                if (this.gridState[r][c] === 'visited' || this.gridState[r][c] === 'path') this.gridState[r][c] = 'empty';
            }
        }
        const queue = [[this.startCoord[0], this.startCoord[1]]];
        const parentMap = {};
        const visitedSet = new Set([`${this.startCoord[0]},${this.startCoord[1]}`]);
        let found = false;

        while (queue.length > 0 && this.pathfinderRunning) {
            const [r, c] = queue.shift();
            if (r === this.endCoord[0] && c === this.endCoord[1]) { found = true; break; }
            if (!(r === this.startCoord[0] && c === this.startCoord[1])) {
                this.gridState[r][c] = 'visited'; this.renderPathGrid(); await delay(40);
            }
            const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];
            for (let [dr, dc] of directions) {
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < this.GRID_SIZE && nc >= 0 && nc < this.GRID_SIZE) {
                    if (this.gridState[nr][nc] !== 'wall' && !visitedSet.has(`${nr},${nc}`)) {
                        visitedSet.add(`${nr},${nc}`); parentMap[`${nr},${nc}`] = [r, c]; queue.push([nr, nc]);
                    }
                }
            }
        }
        if (found && this.pathfinderRunning) {
            let curr = `${this.endCoord[0]},${this.endCoord[1]}`;
            const pathArray = [];
            while (parentMap[curr]) {
                const parent = parentMap[curr];
                if (!(parent[0] === this.startCoord[0] && parent[1] === this.startCoord[1])) pathArray.push(parent);
                curr = `${parent[0]},${parent[1]}`;
            }
            pathArray.reverse();
            for (let [pr, pc] of pathArray) {
                if (!this.pathfinderRunning) break;
                this.gridState[pr][pc] = 'path'; this.renderPathGrid(); await delay(60);
            }
        }
        this.pathfinderRunning = false;
    }
}
customElements.define('algo-pathfinder', AlgoPathfinder);

/* =========================================================================
 * 5. RECOMMEND COMPONENT (추천 시스템)
 * ========================================================================= */
class AlgoRecommend extends HTMLElement {
    constructor() {
        super();
        this.MOVIE_DATABASE = {
            groupA: [
                { title: '사이버펑크 네온 2099', genre: 'SF / 액션', text: '인간성의 한계에 도전하는 SF 액션 영화', score: '★★★★★ 4.9' },
                { title: '불렛 트레인: 무한질주', genre: '액션', text: '가장 화끈한 추격전과 실시간 충돌 시퀀스', score: '★★★★☆ 4.5' }
            ],
            groupB: [
                { title: '벚꽃이 지는 겨울밤', genre: '멜로 / 드라마', text: '감정 선을 따라 정교하게 설계된 로맨스 서사', score: '★★★★★ 4.8' },
                { title: '알고리즘의 계절', genre: '코미디 / 멜로', text: '개발자들의 코딩 라이프 속 꽃피는 연애 스토리', score: '★★★★☆ 4.3' }
            ]
        };
        this.groupAProfile = [5, 1, 5]; this.groupBProfile = [1, 5, 2];
    }

    connectedCallback() {
        this.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-900/40 border border-slate-800 rounded-xl p-6 sm:p-8 backdrop-blur">
                <div class="lg:col-span-5 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-2 mb-3">
                            <span class="text-xs font-mono px-2 py-1 rounded bg-slate-800 text-slate-300">Collaborative Filtering</span>
                            <span class="text-xs font-mono px-2 py-1 rounded bg-[#10B981]/20 text-[#10B981]">Cosine Similarity</span>
                        </div>
                        <h2 class="text-2xl font-bold text-white mb-4">OTT 콘텐츠 추천</h2>
                        <p class="text-slate-400 text-sm leading-relaxed mb-6">사용자의 영화 장르 선호도를 3차원 벡터(액션, 로맨스, SF)로 표현하고 코사인 유사도를 연산합니다.</p>
                    </div>
                    <div class="space-y-4 border-t border-slate-800 pt-6">
                        <div class="space-y-3 text-xs">
                            <div><div class="flex justify-between mb-1"><span>액션</span><span id="val-action" class="text-[#10B981]">3</span></div><input type="range" id="slide-action" min="1" max="5" value="3" class="w-full accent-[#10B981] bg-slate-800 h-1"></div>
                            <div><div class="flex justify-between mb-1"><span>로맨스</span><span id="val-romance" class="text-[#10B981]">3</span></div><input type="range" id="slide-romance" min="1" max="5" value="3" class="w-full accent-[#10B981] bg-slate-800 h-1"></div>
                            <div><div class="flex justify-between mb-1"><span>SF</span><span id="val-scifi" class="text-[#10B981]">3</span></div><input type="range" id="slide-scifi" min="1" max="5" value="3" class="w-full accent-[#10B981] bg-slate-800 h-1"></div>
                        </div>
                    </div>
                </div>
                <div class="lg:col-span-7 space-y-6">
                    <div class="bg-slate-950 p-6 rounded-lg border border-slate-800">
                        <div class="space-y-4 text-xs">
                            <div><div class="flex justify-between mb-1"><span>비교군 A (액션)</span><span id="sim-a" class="text-[#10B981]">0%</span></div><div class="w-full h-2 bg-slate-900 rounded-full"><div id="bar-sim-a" class="h-full bg-gradient-to-r from-teal-500 to-[#10B981]" style="width:0%"></div></div></div>
                            <div><div class="flex justify-between mb-1"><span>비교군 B (로맨스)</span><span id="sim-b" class="text-[#10B981]">0%</span></div><div class="w-full h-2 bg-slate-900 rounded-full"><div id="bar-sim-b" class="h-full bg-gradient-to-r from-teal-500 to-[#10B981]" style="width:0%"></div></div></div>
                        </div>
                    </div>
                    <div id="recommend-results" class="grid grid-cols-1 sm:grid-cols-2 gap-4"></div>
                </div>
            </div>
        `;
        this.querySelectorAll('input[type="range"]').forEach(input => input.addEventListener('input', () => this.updateRecommendation()));
        this.updateRecommendation();
    }

    cosineSimilarity(vec1, vec2) {
        const dot = vec1[0]*vec2[0] + vec1[1]*vec2[1] + vec1[2]*vec2[2];
        const n1 = Math.sqrt(vec1[0]**2 + vec1[1]**2 + vec1[2]**2);
        const n2 = Math.sqrt(vec2[0]**2 + vec2[1]**2 + vec2[2]**2);
        return (n1 === 0 || n2 === 0) ? 0 : dot / (n1 * n2);
    }

    updateRecommendation() {
        const act = parseFloat(this.querySelector('#slide-action').value);
        const rom = parseFloat(this.querySelector('#slide-romance').value);
        const sci = parseFloat(this.querySelector('#slide-scifi').value);
        this.querySelector('#val-action').innerText = act; this.querySelector('#val-romance').innerText = rom; this.querySelector('#val-scifi').innerText = sci;

        const simA = this.cosineSimilarity([act, rom, sci], this.groupAProfile);
        const simB = this.cosineSimilarity([act, rom, sci], this.groupBProfile);
        const pA = (simA * 100).toFixed(1); const pB = (simB * 100).toFixed(1);

        this.querySelector('#sim-a').innerText = `${pA}%`; this.querySelector('#sim-b').innerText = `${pB}%`;
        this.querySelector('#bar-sim-a').style.width = `${pA}%`; this.querySelector('#bar-sim-b').style.width = `${pB}%`;

        const container = this.querySelector('#recommend-results'); container.innerHTML = '';
        const group = simA >= simB ? this.MOVIE_DATABASE.groupA : this.MOVIE_DATABASE.groupB;
        group.forEach(m => {
            const card = document.createElement('div'); card.className = "bg-slate-900 border border-slate-800 rounded-md p-4 flex flex-col justify-between shadow";
            card.innerHTML = `<div><span class="text-[10px] text-[#10B981] font-mono tracking-wider block mb-1">${m.genre}</span><h4 class="text-white font-bold text-sm mb-1">${m.title}</h4><p class="text-xs text-slate-400 leading-relaxed mb-4">${m.text}</p></div><div class="flex justify-between items-center text-xs"><span class="text-amber-400 font-mono">${m.score}</span></div>`;
            container.appendChild(card);
        });
    }
}
customElements.define('algo-recommend', AlgoRecommend);

/* =========================================================================
 * 6. SORT COMPONENT (SNS 피드 버블 정렬)
 * ========================================================================= */
class AlgoSort extends HTMLElement {
    constructor() { super(); this.sortArray = [45, 12, 89, 34, 76, 23, 91, 58]; this.isSorting = false; }
    connectedCallback() {
        this.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-900/40 border border-slate-800 rounded-xl p-6 sm:p-8 backdrop-blur">
                <div class="lg:col-span-5 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-2 mb-3"><span class="text-xs font-mono px-2 py-1 rounded bg-slate-800 text-slate-300">Sorting</span></div>
                        <h2 class="text-2xl font-bold text-white mb-4">SNS 피드 정렬 (Bubble Sort)</h2>
                        <p class="text-slate-400 text-sm leading-relaxed mb-6">서로 이웃한 데이터들을 순차적으로 검증하여 큰 데이터를 밀어내는 버블 정렬의 과정을 제어합니다.</p>
                    </div>
                    <div class="space-y-4 border-t border-slate-800 pt-6">
                        <select id="sort-speed" class="bg-slate-800 text-white rounded px-2 py-1 text-xs"><option value="400">빠름</option><option value="150">매우 빠름</option></select>
                        <div class="flex gap-2"><button id="btn-sort" class="flex-1 py-2 rounded-md bg-slate-800 text-white font-semibold text-sm hover:bg-[#10B981] hover:text-slate-950 transition-colors">시작</button><button id="btn-shuffle" class="px-4 py-2 rounded-md bg-slate-800 text-slate-400 text-sm">셔플</button></div>
                    </div>
                </div>
                <div class="lg:col-span-7 bg-slate-950 p-6 rounded-lg border border-slate-800"><div id="sort-visual-container" class="grid grid-cols-2 sm:grid-cols-4 gap-3 min-h-[140px]"></div></div>
            </div>
        `;
        this.querySelector('#btn-sort').addEventListener('click', () => this.runBubbleSort());
        this.querySelector('#btn-shuffle').addEventListener('click', () => this.shuffleSortCards());
        this.shuffleSortCards();
    }
    shuffleSortCards() {
        if (this.isSorting) return;
        this.sortArray = Array.from({ length: 8 }, () => Math.floor(Math.random() * 95) + 5); this.renderSortField();
    }
    renderSortField(active = [], done = []) {
        const container = this.querySelector('#sort-visual-container'); container.innerHTML = '';
        this.sortArray.forEach((val, idx) => {
            const card = document.createElement('div'); card.className = "bg-slate-900 border border-slate-800 rounded-md p-3 text-center transition-all duration-300 transform flex flex-col justify-between";
            if (active.includes(idx)) card.classList.add('border-[#10B981]', 'scale-105', 'bg-slate-800');
            else if (done.includes(idx)) card.classList.add('border-emerald-700/40', 'opacity-60');
            card.innerHTML = `<div class="text-[9px] text-slate-500 font-mono">ID #${idx+101}</div><div class="my-2 font-mono font-bold text-white text-xl">${val}</div><div class="w-full bg-slate-950 h-1 rounded-full"><div class="bg-[#10B981] h-full" style="width:${val}%"></div></div>`;
            container.appendChild(card);
        });
    }
    async runBubbleSort() {
        if (this.isSorting) return; this.isSorting = true;
        this.querySelector('#btn-sort').disabled = true; this.querySelector('#btn-shuffle').disabled = true;
        const speed = parseInt(this.querySelector('#sort-speed').value);
        const n = this.sortArray.length; const done = [];
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                this.renderSortField([j, j + 1], done); await delay(speed);
                if (this.sortArray[j] < this.sortArray[j + 1]) {
                    const t = this.sortArray[j]; this.sortArray[j] = this.sortArray[j + 1]; this.sortArray[j + 1] = t;
                    this.renderSortField([j, j + 1], done); await delay(speed);
                }
            }
            done.push(n - i - 1);
        }
        done.push(0); this.renderSortField([], done);
        this.isSorting = false; this.querySelector('#btn-sort').disabled = false; this.querySelector('#btn-shuffle').disabled = false;
    }
}
customElements.define('algo-sort', AlgoSort);

/* =========================================================================
 * 7. SEARCH COMPONENT (데이터 검색 방식 비교)
 * ========================================================================= */
class AlgoSearch extends HTMLElement {
    constructor() { super(); this.searchArray = [2, 5, 8, 12, 16, 23, 30, 38, 42, 45, 49, 53, 58, 62, 67, 71, 75, 79, 83, 88, 90, 93, 97, 102, 109, 115, 120, 124, 130, 135, 142, 148]; this.searchSimulatorRunning = false; }
    connectedCallback() {
        this.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-slate-900/40 border border-slate-800 rounded-xl p-6 sm:p-8 backdrop-blur">
                <div class="lg:col-span-4 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center gap-2 mb-3"><span class="text-xs font-mono px-2 py-1 rounded bg-slate-800 text-slate-300">Searching</span></div>
                        <h2 class="text-2xl font-bold text-white mb-4">데이터 검색 방식 비교</h2>
                        <p class="text-slate-400 text-sm leading-relaxed mb-6">선형 탐색과 이진 탐색의 데이터 접근 효율성 격차를 실시간 분할 화면으로 대조 연산합니다.</p>
                    </div>
                    <div class="space-y-4 border-t border-slate-800 pt-6">
                        <input type="number" id="search-target" value="38" class="w-full bg-slate-800 border border-slate-700 rounded py-2 px-3 text-sm focus:outline-none">
                        <button id="btn-search" class="w-full py-2 rounded-md bg-[#10B981] text-slate-950 font-bold text-sm">탐색 시작</button>
                    </div>
                </div>
                <div class="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="bg-slate-950 p-4 rounded-lg border border-slate-800"><div class="flex justify-between mb-2 text-xs"><span>선형 탐색</span><span id="linear-steps">0</span></div><div id="linear-grid" class="grid grid-cols-8 gap-1 max-h-[180px] overflow-y-auto"></div></div>
                    <div class="bg-slate-950 p-4 rounded-lg border border-slate-800"><div class="flex justify-between mb-2 text-xs"><span>이진 탐색</span><span id="binary-steps">0</span></div><div id="binary-grid" class="grid grid-cols-8 gap-1 max-h-[180px] overflow-y-auto"></div></div>
                </div>
            </div>
        `;
        this.querySelector('#btn-search').addEventListener('click', () => this.runSearchSimulation());
        this.initSearchGrids();
    }
    initSearchGrids() {
        const lg = this.querySelector('#linear-grid'); const bg = this.querySelector('#binary-grid');
        lg.innerHTML = ''; bg.innerHTML = '';
        this.searchArray.forEach(v => {
            const l = document.createElement('div'); l.id = `l-cell-${v}`; l.className = "aspect-square rounded bg-slate-900 text-slate-400 flex items-center justify-center text-xs border border-slate-800 font-mono"; l.innerText = v; lg.appendChild(l);
            const b = document.createElement('div'); b.id = `b-cell-${v}`; b.className = "aspect-square rounded bg-slate-900 text-slate-400 flex items-center justify-center text-xs border border-slate-800 font-mono"; b.innerText = v; bg.appendChild(b);
        });
    }
    async runSearchSimulation() {
        if (this.searchSimulatorRunning) return; this.searchSimulatorRunning = true;
        this.initSearchGrids(); const target = parseInt(this.querySelector('#search-target').value);
        if (isNaN(target)) { this.searchSimulatorRunning = false; return; }
        await Promise.all([this.runLinear(target), this.runBinary(target)]);
        this.searchSimulatorRunning = false;
    }
    async runLinear(t) {
        let s = 0;
        for (let i=0; i<this.searchArray.length; i++) {
            s++; this.querySelector('#linear-steps').innerText = s;
            const v = this.searchArray[i]; const cell = this.querySelector(`#l-cell-${v}`);
            if (cell) {
                if (v === t) { cell.className = "aspect-square rounded bg-rose-500 text-white flex items-center justify-center text-xs font-bold"; break; }
                else cell.className = "aspect-square rounded bg-rose-500/10 text-rose-400/40 flex items-center justify-center text-xs border border-rose-950";
            }
            await delay(150);
        }
    }
    async runBinary(t) {
        let s = 0, l = 0, r = this.searchArray.length - 1;
        while (l <= r) {
            s++; this.querySelector('#binary-steps').innerText = s;
            const m = Math.floor((l + r) / 2); const v = this.searchArray[m];
            for (let k=0; k<this.searchArray.length; k++) {
                const cell = this.querySelector(`#b-cell-${this.searchArray[k]}`);
                if (cell && (k < l || k > r)) cell.className = "aspect-square rounded bg-slate-950 text-slate-800 flex items-center justify-center text-xs opacity-30";
            }
            const cell = this.querySelector(`#b-cell-${v}`);
            if (cell) cell.className = "aspect-square rounded border border-[#10B981] bg-slate-800 text-white flex items-center justify-center text-xs font-bold animate-pulse";
            await delay(500);
            if (v === t) { if (cell) cell.className = "aspect-square rounded bg-[#10B981] text-slate-950 flex items-center justify-center text-xs font-bold"; break; }
            else if (v < t) l = m + 1; else r = m - 1;
        }
    }
}
customElements.define('algo-search', AlgoSearch);

/* =========================================================================
 * 8. ALGO FOOTER COMPONENT
 * ========================================================================= */
class AlgoFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
            <footer class="border-t border-slate-800 bg-slate-950/40 py-6 mt-12">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-500">
                    <p>© 2026 ALGORITHM_DECODE. 모든 리소스는 캡슐화 모듈 컴포넌트로 재사용됩니다.</p>
                </div>
            </footer>
        `;
    }
}
customElements.define('algo-footer', AlgoFooter);