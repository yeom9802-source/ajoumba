export interface Quiz {
  question: string;
  options: string[];
  answerIndex: number;
}

export interface Monster {
  id: string;
  name: string;
  concept: string;
  description: string;
  codeExample: string;
  teacherTip: string;
  color: string;
  emoji: string;
  maxHp: number;
  quizzes: Quiz[];
}

export const MONSTERS: Monster[] = [
  // -------- 기존 6마리 --------
  {
    id: "print",
    name: "프린트몬",
    concept: "print()",
    description: "배 안에 있는 글자나 숫자를 화면으로 뱉어내는 몬스터입니다.",
    codeExample: "print('Hello Python!')",
    teacherTip: "콤마(,)로 여러 개 출력 시 자동으로 띄어쓰기가 들어간다는 사실, 잊지 마세요!",
    color: "bg-blue-500",
    emoji: "🖨️",
    maxHp: 100,
    quizzes: [
      {
        question: "화면에 '안녕'이라는 글자를 올바르게 보여주는 파이썬 코드는?",
        options: ["print('안녕')", "out('안녕')", "echo('안녕')", "'안녕'"],
        answerIndex: 0
      },
      {
        question: "print('A', 'B') 를 실행하면 어떻게 출력될까?",
        options: ["AB", "A B", "A, B", "에러"],
        answerIndex: 1
      }
    ]
  },
  {
    id: "input",
    name: "인풋몬",
    concept: "input()",
    description: "사용자가 키보드로 먹이를 줄 때까지 가만히 기다리는 몬스터입니다.",
    codeExample: "name = input('이름을 입력하세요: ')",
    teacherTip: "무조건 100% 문자열(str)로 받아온다는 점! 숫자 10을 입력해도 문자열 '10'이 됩니다!",
    color: "bg-green-500",
    emoji: "⌨️",
    maxHp: 100,
    quizzes: [
      {
        question: "input()으로 입력받은 데이터의 기본 자료형(타입)은 무엇일까?",
        options: ["무조건 정수(int)", "무조건 문자열(str)", "알 수 없다", "실수(float)"],
        answerIndex: 1
      }
    ]
  },
  {
    id: "int",
    name: "인트몬",
    concept: "int()",
    description: "문자로 된 숫자나 소숫점을 씹어먹고 깔끔한 정수로 뱉는 몬스터입니다.",
    codeExample: "age = int('20')\nprint(age + 1) # 21",
    teacherTip: "int('10')은 되지만 int('안녕')은 에러(ValueError)가 발생합니다. 조심하세요!",
    color: "bg-red-500",
    emoji: "🔢",
    maxHp: 100,
    quizzes: [
      {
        question: "int('3.14') 코드를 실행하면 어떤 일이 발생할까?",
        options: ["3이 된다", "3.14 그대로 유지된다", "가장 가까운 3으로 반올림된다", "ValueError (에러 발생)"],
        answerIndex: 3
      }
    ]
  },
  {
    id: "float",
    name: "플롯몬",
    concept: "float()",
    description: "딱 떨어지는 정수도 소수점이 있는 실수로 만들어주는 섬세한 몬스터입니다.",
    codeExample: "pi = float('3.14')",
    teacherTip: "파이썬에서 나누기(/) 연산을 하면 결과는 항상 소수점이 있는 float가 된다는 점 기억하세요!",
    color: "bg-purple-500",
    emoji: "💧",
    maxHp: 100,
    quizzes: [
      {
        question: "파이썬에서 정수끼리 나누기(예: 5 / 2)를 한 결과의 자료형은?",
        options: ["int (정수)", "float (실수)", "str (문자열)", "오류가 난다"],
        answerIndex: 1
      }
    ]
  },
  {
    id: "str",
    name: "스트링몬",
    concept: "str()",
    description: "숫자든 뭐든 다 문자로 포장해버리는 마법사 몬스터입니다.",
    codeExample: "msg = '내 나이는 ' + str(20) + '살'",
    teacherTip: "글자와 숫자를 더할 때 숫자를 str()로 안 감싸면 에러(TypeError)가 납니다. 시험에 진짜 자주 나와요!",
    color: "bg-yellow-500",
    emoji: "🧙‍♂️",
    maxHp: 100,
    quizzes: [
      {
        question: "'나이는 ' + 20 을 파이썬에서 그냥 실행하면 어떻게 될까?",
        options: ["'나이는 20' 이 된다", "'나이는 2 0' 이 된다", "TypeError (에러 발생)", "무시된다"],
        answerIndex: 2
      }
    ]
  },
  {
    id: "assign",
    name: "이퀄몬",
    concept: "=",
    description: "오른쪽에 있는 물건을 왼쪽 상자(변수)에 쑥 밀어넣는 몬스터입니다.",
    codeExample: "score = 100",
    teacherTip: "수학의 '같다'가 아닙니다! 프로그래밍에서 '='는 오른쪽 값을 왼쪽 변수에 '넣는다'입니다! (같다는 ==)",
    color: "bg-indigo-500",
    emoji: "📦",
    maxHp: 100,
    quizzes: [
      {
        question: "파이썬에서 x = 10 의 올바른 의미는?",
        options: ["x와 10은 같다", "10을 x라는 변수에 넣는다(할당한다)", "10진수 x를 만든다", "x의 10배를 뜻한다"],
        answerIndex: 1
      }
    ]
  },

  // -------- 신규 6마리 --------
  {
    id: "if",
    name: "이프몬",
    concept: "if",
    description: "조건이 맞을 때만 문을 열어주는 깐깐한 수문장 몬스터입니다. 들여쓰기를 안 하면 화를 냅니다!",
    codeExample: "if score >= 90:\n    print('A학점')",
    teacherTip: "파이썬에서 if문 끝에는 반드시 콜론(:)을 붙여야 하고, 바로 다음 줄은 들여쓰기(Tab 또는 스페이스 4칸)를 해야 합니다!",
    color: "bg-[#e57373]",
    emoji: "🚪",
    maxHp: 100,
    quizzes: [
      {
        question: "if 조건문 줄 맨 끝에 반드시 써야 하는 기호는 무엇일까?",
        options: ["; (세미콜론)", ": (콜론)", ". (마침표)", ", (쉼표)"],
        answerIndex: 1
      }
    ]
  },
  {
    id: "for",
    name: "포문몬",
    concept: "for",
    description: "정해진 횟수만큼 똑같은 일을 지치지도 않고 반복하는 쳇바퀴 몬스터입니다.",
    codeExample: "for i in range(3):\n    print('안녕')",
    teacherTip: "range(3)은 1,2,3이 아니라 0,1,2 라는 사실을 꼭 기억하세요! (3번 반복하는 건 맞습니다)",
    color: "bg-[#f06292]",
    emoji: "🔁",
    maxHp: 100,
    quizzes: [
      {
        question: "for i in range(3): 의 내부 코드는 총 몇 번 반복될까?",
        options: ["2번", "3번", "4번", "무한반복"],
        answerIndex: 1
      }
    ]
  },
  {
    id: "list",
    name: "리스트몬",
    concept: "[] (List)",
    description: "데이터를 기차처럼 칸칸이 연결해서 끌고 다니는 화물열차 몬스터입니다.",
    codeExample: "fruits = ['사과', '바나나', '포도']\nprint(fruits[0]) # 사과",
    teacherTip: "컴퓨터는 숫자를 1이 아니라 0부터 셉니다! 첫 번째 과일을 꺼내려면 인덱스로 0번을 써야 합니다.",
    color: "bg-[#ba68c8]",
    emoji: "🚂",
    maxHp: 100,
    quizzes: [
      {
        question: "리스트에서 안에 들어있는 가장 첫 번째 칸의 데이터를 가져오기 위한 올바른 인덱스는 몇 번일까?",
        options: ["1번", "-1번", "0번", "맨처음번"],
        answerIndex: 2
      }
    ]
  },
  {
    id: "len",
    name: "렌몬",
    concept: "len()",
    description: "글자나 리스트가 얼마나 긴지 자를 대고 재보는 측정 몬스터입니다.",
    codeExample: "length = len('Python')\nprint(length) # 6",
    teacherTip: "len() 함수 안에는 무언가 길이를 잴 수 있는 것(문자열, 리스트 등)이 들어가야 해요. 숫자는 길이를 잴 수 없어서 TypeError가 납니다!",
    color: "bg-[#4db6ac]",
    emoji: "📏",
    maxHp: 100,
    quizzes: [
      {
        question: "len('Hello') 의 결과값은 무엇일까?",
        options: ["4", "5", "6", "에러"],
        answerIndex: 1
      }
    ]
  },
  {
    id: "equals",
    name: "비교몬",
    concept: "==",
    description: "두 값이 똑같이 생겼는지 돋보기로 꼼꼼히 비교해보는 의심많은 탐정 몬스터입니다.",
    codeExample: "if target == 10:\n    print('정답!')",
    teacherTip: "변수 상자에 값을 넣을 때는 '=' 한 개! 양쪽 값이 같은지 질문할 때는 '==' 두 개! 헷갈리면 절대 안됩니다!",
    color: "bg-[#7986cb]",
    emoji: "🔍",
    maxHp: 100,
    quizzes: [
      {
        question: "다음 중 파이썬에서 'x와 y가 숫자로 완전히 같다'를 증명하기 위한 코드는?",
        options: ["x = y", "x == y", "x === y", "x > y"],
        answerIndex: 1
      }
    ]
  },
  {
    id: "sum",
    name: "썸몬",
    concept: "sum()",
    description: "숫자들이 담긴 바구니를 통째로 부어서 다 더해주는 계산기 몬스터입니다.",
    codeExample: "total = sum([1, 2, 3])\nprint(total) # 6",
    teacherTip: "sum() 함수는 반드시 리스트나 튜플처럼 하나로 묶인 숫자 뭉치(반복 가능한 객체)를 넘겨주어야 계산할 수 있습니다!",
    color: "bg-[#fbc02d]",
    emoji: "🧮",
    maxHp: 100,
    quizzes: [
      {
        question: "sum([10, 20, 30]) 코드를 실행한 결과는 파이썬에서 어떻게 나올까?",
        options: ["102030", "50", "60", "오류가 발생한다"],
        answerIndex: 2
      }
    ]
  }
];
