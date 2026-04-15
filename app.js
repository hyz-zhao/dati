// 游戏配置
const GAME_CONFIG = {
    TOTAL_QUESTIONS: 10,
    SCORE_PER_CORRECT: 10,
    CHALLENGE_MODE_DURATION: 60, // 计时挑战模式总时长（秒）
    BONUS_POINTS_PER_SECOND: 1, // 每剩余1秒的额外加分
    EXP_PER_CORRECT: 10, // 每答对一题获得的经验值
    LEVEL_UP_EXP: 50, // 升级所需的经验值
    LEVEL_SKINS: {
        1: { background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%)', name: '初始皮肤' },
        2: { background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', name: '进阶皮肤' },
        3: { background: 'linear-gradient(135deg, #16213e 0%, #0f3460 50%, #16213e 100%)', name: '专家皮肤' },
        4: { background: 'linear-gradient(135deg, #0f3460 0%, #16213e 50%, #1a1a2e 100%)', name: '大师皮肤' },
        5: { background: 'linear-gradient(135deg, #1a1a2e 0%, #0f3460 50%, #16213e 100%)', name: '传说皮肤' }
    } // 不同等级对应的皮肤
};

// 题库数据
const QUESTIONS = [
    // 语文题
    {
        id: 1,
        subject: '语文',
        question: '下列哪个成语表示"做事有始有终"？',
        options: {
            A: '半途而废',
            B: '有头无尾',
            C: '善始善终',
            D: '虎头蛇尾'
        },
        answer: 'C'
    },
    {
        id: 2,
        subject: '语文',
        question: '"床前明月光，疑是地上霜"出自哪位诗人？',
        options: {
            A: '李白',
            B: '杜甫',
            C: '王维',
            D: '白居易'
        },
        answer: 'A'
    },
    // 数学题
    {
        id: 3,
        subject: '数学',
        question: '2 + 2 × 2 等于多少？',
        options: {
            A: '6',
            B: '8',
            C: '10',
            D: '12'
        },
        answer: 'A'
    },
    {
        id: 4,
        subject: '数学',
        question: '一个三角形的内角和是多少度？',
        options: {
            A: '90度',
            B: '180度',
            C: '270度',
            D: '360度'
        },
        answer: 'B'
    },
    // 英语题
    {
        id: 5,
        subject: '英语',
        question: '"Hello"的中文意思是什么？',
        options: {
            A: '再见',
            B: '你好',
            C: '谢谢',
            D: '对不起'
        },
        answer: 'B'
    },
    {
        id: 6,
        subject: '英语',
        question: '下列哪个是星期几的英文？',
        options: {
            A: 'Apple',
            B: 'Monday',
            C: 'January',
            D: 'Summer'
        },
        answer: 'B'
    },
    // 编程题
    {
        id: 7,
        subject: '编程',
        question: 'Java中，下列哪个是正确的变量声明？',
        options: {
            A: 'int 123var;',
            B: 'int var123;',
            C: 'int @var;',
            D: 'int var-123;'
        },
        answer: 'B'
    },
    {
        id: 8,
        subject: '编程',
        question: 'Verilog中，下列哪个是基本数据类型？',
        options: {
            A: 'integer',
            B: 'string',
            C: 'float',
            D: 'double'
        },
        answer: 'A'
    },
    {
        id: 9,
        subject: '编程',
        question: 'Java中，下列哪个关键字用于定义类？',
        options: {
            A: 'class',
            B: 'function',
            C: 'def',
            D: 'struct'
        },
        answer: 'A'
    },
    {
        id: 10,
        subject: '编程',
        question: 'Verilog中，下列哪个是赋值运算符？',
        options: {
            A: '==',
            B: '!=',
            C: '<=',
            D: '='
        },
        answer: 'C'
    }
];

// 游戏状态
let gameState = {
    currentQuestionIndex: 0,
    score: 0,
    correctCount: 0,
    startTime: null,
    timer: null,
    challengeMode: false, // 是否为计时挑战模式
    remainingTime: 0, // 剩余时间（秒）
    exp: 0, // 经验值
    level: 1 // 等级
};

// DOM元素
const elements = {
    score: document.getElementById('score'),
    timer: document.getElementById('timer'),
    subject: document.getElementById('subject'),
    questionNumber: document.getElementById('question-number'),
    questionText: document.getElementById('question-text'),
    options: {
        A: document.getElementById('option-A'),
        B: document.getElementById('option-B'),
        C: document.getElementById('option-C'),
        D: document.getElementById('option-D')
    },
    optionTexts: {
        A: document.getElementById('option-text-A'),
        B: document.getElementById('option-text-B'),
        C: document.getElementById('option-text-C'),
        D: document.getElementById('option-text-D')
    },
    progressBar: document.getElementById('progress-bar'),
    gameOverModal: document.getElementById('game-over-modal'),
    finalScore: document.getElementById('final-score'),
    accuracy: document.getElementById('accuracy'),
    level: document.getElementById('level'),
    restartBtn: document.getElementById('restart-btn'),
    importBtn: document.getElementById('import-btn'),
    importModal: document.getElementById('import-modal'),
    jsonInput: document.getElementById('json-input'),
    textInput: document.getElementById('text-input'),
    cancelImportBtn: document.getElementById('cancel-import-btn'),
    confirmImportBtn: document.getElementById('confirm-import-btn'),
    challengeModeBtn: document.getElementById('challenge-mode-btn'),
    level: document.getElementById('level'),
    exp: document.getElementById('exp'),
    levelUpModal: document.getElementById('level-up-modal'),
    newLevel: document.getElementById('new-level'),
    unlockedSkin: document.getElementById('unlocked-skin'),
    closeLevelUpBtn: document.getElementById('close-level-up-btn')
};

// 初始化游戏
function initGame() {
    // 重置游戏状态
    gameState = {
        currentQuestionIndex: 0,
        score: 0,
        correctCount: 0,
        startTime: Date.now(),
        timer: null,
        challengeMode: gameState.challengeMode || false, // 保持当前模式
        remainingTime: gameState.challengeMode ? GAME_CONFIG.CHALLENGE_MODE_DURATION : 0 // 计时挑战模式下设置剩余时间
    };

    // 更新UI
    updateScore();
    updateTimer();
    loadQuestion();
    updateProgressBar();

    // 更新挑战模式按钮状态
    if (gameState.challengeMode) {
        elements.challengeModeBtn.classList.add('active');
        elements.challengeModeBtn.textContent = '普通模式';
    } else {
        elements.challengeModeBtn.classList.remove('active');
        elements.challengeModeBtn.textContent = '计时挑战模式';
    }

    // 开始计时
    startTimer();

    // 绑定选项点击事件
    Object.values(elements.options).forEach(option => {
        option.addEventListener('click', handleOptionClick);
    });

    // 绑定重新开始按钮事件
    elements.restartBtn.addEventListener('click', restartGame);

    // 绑定导入按钮事件
    elements.importBtn.addEventListener('click', () => {
        elements.importModal.classList.add('active');
    });

    // 绑定取消导入按钮事件
    elements.cancelImportBtn.addEventListener('click', () => {
        elements.importModal.classList.remove('active');
        elements.jsonInput.value = '';
        elements.textInput.value = '';
    });

    // 绑定确认导入按钮事件
    elements.confirmImportBtn.addEventListener('click', importQuestions);

    // 绑定计时挑战模式按钮事件
    elements.challengeModeBtn.addEventListener('click', toggleChallengeMode);

    // 绑定升级弹窗关闭按钮事件
    elements.closeLevelUpBtn.addEventListener('click', () => {
        elements.levelUpModal.classList.remove('active');
    });

    // 更新等级和经验值显示
    updateLevelAndExp();

    // 更新皮肤
    updateSkin();
}

// 切换计时挑战模式
function toggleChallengeMode() {
    gameState.challengeMode = !gameState.challengeMode;
    if (gameState.challengeMode) {
        elements.challengeModeBtn.classList.add('active');
        elements.challengeModeBtn.textContent = '普通模式';
    } else {
        elements.challengeModeBtn.classList.remove('active');
        elements.challengeModeBtn.textContent = '计时挑战模式';
    }
    restartGame();
}

// 导入题库
function importQuestions() {
    const jsonInput = elements.jsonInput.value.trim();
    const textInput = elements.textInput.value.trim();

    let importedQuestions = [];

    // 尝试从JSON输入解析
    if (jsonInput) {
        try {
            importedQuestions = JSON.parse(jsonInput);
            if (Array.isArray(importedQuestions) && importedQuestions.length > 0) {
                // 验证题库格式
                if (validateQuestions(importedQuestions)) {
                    QUESTIONS.length = 0;
                    importedQuestions.forEach((q, index) => {
                        QUESTIONS.push({
                            id: index + 1,
                            subject: q.subject,
                            question: q.question,
                            options: q.options,
                            answer: q.answer
                        });
                    });
                    GAME_CONFIG.TOTAL_QUESTIONS = QUESTIONS.length;
                    elements.importModal.classList.remove('active');
                    elements.jsonInput.value = '';
                    elements.textInput.value = '';
                    restartGame();
                    return;
                } else {
                    alert('JSON格式不正确，请检查题目格式');
                    return;
                }
            }
        } catch (e) {
            // JSON解析失败，尝试从文本输入解析
        }
    }

    // 尝试从文本输入解析
    if (textInput) {
        try {
            importedQuestions = parseTextQuestions(textInput);
            if (importedQuestions.length > 0) {
                QUESTIONS.length = 0;
                importedQuestions.forEach((q, index) => {
                    QUESTIONS.push({
                        id: index + 1,
                        subject: q.subject,
                        question: q.question,
                        options: q.options,
                        answer: q.answer
                    });
                });
                GAME_CONFIG.TOTAL_QUESTIONS = QUESTIONS.length;
                elements.importModal.classList.remove('active');
                elements.jsonInput.value = '';
                elements.textInput.value = '';
                restartGame();
                return;
            } else {
                alert('文本格式不正确，请检查题目格式');
                return;
            }
        } catch (e) {
            alert('文本格式不正确，请检查题目格式');
            return;
        }
    }

    alert('请输入题库数据');
}

// 验证题库格式
function validateQuestions(questions) {
    return questions.every(q => {
        return q.subject && q.question && q.options && q.answer &&
               typeof q.options === 'object' &&
               Object.keys(q.options).length === 4 &&
               ['A', 'B', 'C', 'D'].every(key => q.options[key]);
    });
}

// 解析文本格式题库
function parseTextQuestions(text) {
    const questions = [];
    const questionBlocks = text.split('\n\n').filter(block => block.trim());

    questionBlocks.forEach(block => {
        const lines = block.trim().split('\n').filter(line => line.trim());
        if (lines.length >= 7) {
            const subject = lines[0].trim();
            const question = lines[1].trim();
            const options = {};
            let answer = '';

            for (let i = 2; i < lines.length - 1; i++) {
                const line = lines[i].trim();
                if (line.startsWith('A.')) {
                    options.A = line.substring(2).trim();
                } else if (line.startsWith('B.')) {
                    options.B = line.substring(2).trim();
                } else if (line.startsWith('C.')) {
                    options.C = line.substring(2).trim();
                } else if (line.startsWith('D.')) {
                    options.D = line.substring(2).trim();
                }
            }

            const answerLine = lines[lines.length - 1].trim();
            if (answerLine.startsWith('答案：')) {
                answer = answerLine.substring(3).trim().toUpperCase();
            }

            if (subject && question && Object.keys(options).length === 4 && answer) {
                questions.push({ subject, question, options, answer });
            }
        }
    });

    return questions;
}

// 更新等级和经验值显示
function updateLevelAndExp() {
    elements.level.textContent = gameState.level;
    elements.exp.textContent = gameState.exp;
}

// 更新皮肤
function updateSkin() {
    const skin = GAME_CONFIG.LEVEL_SKINS[gameState.level] || GAME_CONFIG.LEVEL_SKINS[1];
    document.body.style.background = skin.background;
}

// 添加经验值
function addExp(amount) {
    gameState.exp += amount;
    updateLevelAndExp();

    // 检查是否升级
    const newLevel = Math.floor(gameState.exp / GAME_CONFIG.LEVEL_UP_EXP) + 1;
    if (newLevel > gameState.level) {
        gameState.level = newLevel;
        showLevelUpModal();
        updateSkin();
    }
}

// 显示升级弹窗
function showLevelUpModal() {
    const skin = GAME_CONFIG.LEVEL_SKINS[gameState.level] || GAME_CONFIG.LEVEL_SKINS[1];
    elements.newLevel.textContent = gameState.level;
    elements.unlockedSkin.textContent = skin.name;
    elements.levelUpModal.classList.add('active');
}

// 加载题目
function loadQuestion() {
    const question = QUESTIONS[gameState.currentQuestionIndex];
    
    // 更新题目信息
    elements.questionNumber.textContent = `${gameState.currentQuestionIndex + 1}/${GAME_CONFIG.TOTAL_QUESTIONS}`;
    elements.questionText.textContent = question.question;
    elements.subject.textContent = question.subject;

    // 更新选项
    Object.keys(question.options).forEach(option => {
        elements.optionTexts[option].textContent = question.options[option];
        elements.options[option].classList.remove('correct', 'incorrect');
        elements.options[option].disabled = false;
    });
}

// 处理选项点击
function handleOptionClick(e) {
    const selectedOption = e.target.dataset.option;
    const question = QUESTIONS[gameState.currentQuestionIndex];
    const isCorrect = selectedOption === question.answer;

    // 禁用所有选项
    Object.values(elements.options).forEach(option => {
        option.disabled = true;
    });

    // 显示结果
    if (isCorrect) {
        elements.options[selectedOption].classList.add('correct');
        gameState.score += GAME_CONFIG.SCORE_PER_CORRECT;
        gameState.correctCount++;
        updateScore();
        // 添加经验值
        addExp(GAME_CONFIG.EXP_PER_CORRECT);
    } else {
        elements.options[selectedOption].classList.add('incorrect');
        elements.options[question.answer].classList.add('correct');
    }

    // 延迟加载下一题
    setTimeout(() => {
        gameState.currentQuestionIndex++;
        if (gameState.currentQuestionIndex < GAME_CONFIG.TOTAL_QUESTIONS) {
            loadQuestion();
            updateProgressBar();
        } else {
            endGame();
        }
    }, 1500);
}

// 更新分数
function updateScore() {
    elements.score.textContent = gameState.score;
}

// 开始计时
function startTimer() {
    gameState.timer = setInterval(updateTimer, 1000);
}

// 更新计时器
function updateTimer() {
    if (gameState.challengeMode) {
        // 计时挑战模式：倒计时
        gameState.remainingTime--;
        if (gameState.remainingTime <= 0) {
            gameState.remainingTime = 0;
            endGame();
            return;
        }
        const minutes = Math.floor(gameState.remainingTime / 60).toString().padStart(2, '0');
        const seconds = (gameState.remainingTime % 60).toString().padStart(2, '0');
        elements.timer.textContent = `${minutes}:${seconds}`;
    } else {
        // 普通模式：正计时
        const elapsedTime = Math.floor((Date.now() - gameState.startTime) / 1000);
        const minutes = Math.floor(elapsedTime / 60).toString().padStart(2, '0');
        const seconds = (elapsedTime % 60).toString().padStart(2, '0');
        elements.timer.textContent = `${minutes}:${seconds}`;
    }
}

// 更新进度条
function updateProgressBar() {
    const progress = ((gameState.currentQuestionIndex + 1) / GAME_CONFIG.TOTAL_QUESTIONS) * 100;
    elements.progressBar.style.width = `${progress}%`;
}

// 结束游戏
function endGame() {
    // 停止计时器
    clearInterval(gameState.timer);

    // 计算正确率
    const accuracy = Math.round((gameState.correctCount / GAME_CONFIG.TOTAL_QUESTIONS) * 100);

    // 计时挑战模式：计算剩余时间的额外加分
    if (gameState.challengeMode) {
        const bonusPoints = gameState.remainingTime * GAME_CONFIG.BONUS_POINTS_PER_SECOND;
        gameState.score += bonusPoints;
    }

    // 计算等级
    let level;
    if (accuracy >= 90) {
        level = '专家';
    } else if (accuracy >= 70) {
        level = '高手';
    } else if (accuracy >= 50) {
        level = '新手';
    } else {
        level = '初学者';
    }

    // 更新游戏结束弹窗
    elements.finalScore.textContent = gameState.score;
    elements.accuracy.textContent = `${accuracy}%`;
    elements.level.textContent = level;

    // 显示弹窗
    elements.gameOverModal.classList.add('active');
}

// 重新开始游戏
function restartGame() {
    // 隐藏弹窗
    elements.gameOverModal.classList.remove('active');

    // 重新初始化游戏
    initGame();
}

// 页面加载完成后初始化游戏
document.addEventListener('DOMContentLoaded', initGame);