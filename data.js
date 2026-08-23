/* =========================================================
   중학교 정보 실습 워크북 - 프로그래밍 · 피지컬 컴퓨팅
   인공지능 영역은 별도 사이트로 분리됨
   ========================================================= */

const AREAS = {
  prog: { name: '엔트리 프로그래밍', short: '프로그래밍', color: 'entry', icon: '💻',
    desc: '순차·변수·조건·반복·이벤트·리스트·함수를 직접 만들며 익히고, 테스트와 디버깅을 거쳐 나만의 작은 프로그램으로 완성합니다.' },
  phys: { name: '피지컬 컴퓨팅 · 마이크로비트', short: '마이크로비트', color: 'micro', icon: '🔌',
    desc: '피지컬 컴퓨팅의 원리부터 마이크로비트 기초, 센서 탐구, 시스템 구상·구현과 개선까지 학습합니다.' }
};

const LESSONS = [];
/* ================= 엔트리 프로그래밍 · 2022 개정 재설계 ================= */

LESSONS.push({
  "id": "p01",
  "area": "prog",
  "no": "01",
  "title": "엔트리와 프로그램 실행",
  "subtitle": "블록을 연결해 내 캐릭터를 움직여 보자",
  "meta": {
    "time": "",
    "tool": "엔트리 (playentry.org)",
    "device": "컴퓨터",
    "prereq": "없음",
    "concepts": "프로그램·프로그래밍언어·오브젝트·좌표·순차"
  },
  "sections": [
    {
      "key": "A",
      "title": "시작 체크 · 엔트리, 얼마나 기억나나요?",
      "subtitle": "경험을 확인하고 빠르게 출발하기",
      "html": "<div class=\"hook\"><b>🧠 시작 체크</b><br>정답을 맞히는 시험이 아닙니다. 지금의 나를 가볍게 확인해 보세요.</div><div class=\"activity\"><p><b>엔트리에서 오브젝트를 움직여 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"해봤다\">해봤다</option><option value=\"조금 기억난다\">조금 기억난다</option><option value=\"거의 처음이다\">거의 처음이다</option></select></div><div class=\"activity\"><p><b>x, y 좌표를 보면 방향을 어느 정도 떠올릴 수 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"그렇다\">그렇다</option><option value=\"조금 헷갈린다\">조금 헷갈린다</option><option value=\"처음 본다\">처음 본다</option></select></div><div class=\"activity\"><p><b>블록 순서를 바꾸면 결과도 달라질까요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"달라질 수 있다\">달라질 수 있다</option><option value=\"항상 같다\">항상 같다</option><option value=\"잘 모르겠다\">잘 모르겠다</option></select></div><div class=\"note\">이 주제 마지막에서 시작 체크를 다시 떠올려 봅니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 시작 체크 운영</div><p><b>시간</b> · 3분 이내. 점수화하지 않습니다.</p><p><b>발문</b> · “해봤다는 것과 설명할 수 있다는 것은 같을까?”</p><p><b>유의</b> · 초등 경험자가 많으면 B의 화면 탐색을 2~3분 안에 끝냅니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>진단 문항 안내</b> · 1~2번은 경험 확인이라 정답이 없습니다. 3번은 <b>“달라질 수 있다”</b>가 개념적으로 알맞습니다.</p></div>"
    },
    {
      "key": "B",
      "title": "프로그램과 엔트리",
      "subtitle": "아는 도구를 중학교 개념으로 다시 보기",
      "html": "<div class=\"concept-box\"><b>프로그램</b>은 컴퓨터가 일을 처리하도록 만든 명령의 모음이고, <b>프로그래밍</b>은 그 프로그램을 설계하고 만드는 과정입니다. <b>프로그래밍 언어</b>는 명령을 표현하는 방법입니다.</div>\n<table class=\"tbl\"><tr><th>블록 기반</th><th>텍스트 기반</th></tr><tr><td>엔트리, 스크래치처럼 블록을 조립</td><td>파이썬처럼 글자로 명령을 작성</td></tr></table>\n<p><b>생각하기</b> · 엔트리 블록도 진짜 프로그래밍 언어일까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"내 생각과 이유를 짧게 적어 보세요.\"></textarea>\n<div class=\"activity\"><b>1분 화면 탐색</b><br>오브젝트 목록 · 블록 꾸러미 · 블록 조립소 · 실행 화면 · 모양/소리 영역을 찾아 손가락으로 가리켜 보세요. 이미 아는 학생은 바로 다음 활동으로 이동해도 됩니다.</div>\n<div class=\"concept-box\"><b>오브젝트</b>는 장면 속에서 코드에 따라 동작하는 대상입니다. 엔트리의 블록 코드는 오브젝트에 포함되어 실행됩니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 개념화 포인트</div><p><b>핵심</b> · 엔트리를 ‘쉬운 도구’가 아니라 블록 기반 프로그래밍 언어로 개념화합니다.</p><p><b>인정 답</b> · 블록으로 명령을 표현해 컴퓨터가 실행하게 하므로 프로그래밍 언어라고 볼 수 있음.</p><p><b>오개념</b> · 블록 코딩은 진짜 프로그래밍이 아니라는 생각을 바로잡되 컴파일러/인터프리터까지 확장하지 않습니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 답안</b> · “그렇다. 엔트리도 블록으로 명령을 표현하고, 그 명령을 컴퓨터가 실행하도록 프로그램을 만들기 때문이다.”</p><p><b>인정 범위</b> · 블록/명령/실행/프로그램 중 핵심 의미를 포함하면 표현은 달라도 인정합니다.</p></div>"
    },
    {
      "key": "C",
      "title": "좌표와 순차 실행",
      "subtitle": "움직임의 방향과 명령 순서 읽기",
      "html": "<div class=\"mini-grid\"><div><b>x 좌표</b><br>오른쪽으로 갈수록 +<br>왼쪽으로 갈수록 -</div><div><b>y 좌표</b><br>위로 갈수록 +<br>아래로 갈수록 -</div></div>\n<div class=\"activity\"><b>👀 먼저 예상하기</b><p>오브젝트가 (0, 0)에서 시작해 x가 100만큼 커지고, 이어서 y가 50만큼 작아졌습니다. 마지막 위치는?</p><input class=\"mini-in wide\" type=\"text\" placeholder=\"예: ( , )\"></div>\n<div class=\"quiz\" data-answer=\"1\"><div class=\"qtext\">같은 블록을 사용해도 실행 순서를 바꾸면 결과가 달라질 수 있는 이유는?</div><div class=\"opts\"><div class=\"opt\">좌표는 매번 무작위라서</div><div class=\"opt\">명령이 정해진 순서에 따라 실행되기 때문에</div><div class=\"opt\">오브젝트 이름이 바뀌기 때문에</div></div><div class=\"feedback\"></div></div><div class=\"concept-box\"><b>순차 구조</b> · 명령이 정해진 순서에 따라 차례대로 실행되는 구조입니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 좌표·순차 지도</div><p><b>발문</b> · “오른쪽이 +인지 직접 확인하려면 어떤 작은 실험을 할까?”</p><p><b>수업 포인트</b> · 정확한 좌표 계산보다 x/y 방향과 순차 실행의 효과를 우선합니다.</p><p><b>예상 답</b> · (100, -50).</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 마지막 위치 <b>(100, -50)</b>. 객관식은 <b>② 명령이 정해진 순서에 따라 실행되기 때문에</b>.</p></div>"
    },
    {
      "key": "D",
      "title": "🧩 직접 만들기 · 10초 등장씬",
      "subtitle": "완성 코드를 복사하지 않고 필요한 기능을 조합하기",
      "html": "<div class=\"hook\"><b>미션</b> · 내가 고른 오브젝트가 짧은 등장 장면을 보여 주도록 만들어 봅니다.</div>\n<div class=\"activity\"><b>필수 기능</b><ul class=\"clean\"><li>시작 위치를 내가 정한다.</li><li>서로 다른 움직임 또는 생김새 변화가 2가지 이상 있다.</li><li>말하기·기다리기·소리 중 하나 이상을 사용한다.</li><li>실행 순서를 바꾸었을 때 무엇이 달라지는지 한 번 시험한다.</li></ul></div>\n<div class=\"activity design-card\"><b>내 등장 스타일</b><div class=\"mini-grid\"><div>😎 허세 등장</div><div>👻 깜짝 등장</div><div>🏃 급발진</div><div>🕺 세리머니</div></div><p>내가 고른 스타일 또는 직접 만든 스타일: <input class=\"mini-in wide\" type=\"text\"></p><p>가장 중요하게 배치한 블록 순서와 이유</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"예: 먼저 숨겼다가 이동한 뒤 보이게 했다. 왜 그렇게 했는지도 적어 보세요.\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 등장씬 지도</div><p><b>관찰</b> · 결과가 같아도 블록 순서 설명이 가능한지 봅니다.</p><p><b>막힘 지원</b> · 완성 코드 대신 “위치/움직임/표현” 중 빠진 기능을 질문합니다.</p><p><b>시간</b> · B+C 10~15분, D에 가장 많은 시간을 둡니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · 스타일: “깜짝 등장”. 순서: “처음에는 숨기기 → 위치 이동 → 보이기 → 1초 기다리기 → 말하기”. 이유: “이동하는 모습이 먼저 보이지 않고 원하는 위치에서 갑자기 나타나게 하려고.”</p><p><b>관찰 기준</b> · 필수 기능 충족, 순서를 바꾸어 결과를 비교했는지, 순서 선택 이유를 설명하는지 봅니다.</p></div>"
    },
    {
      "key": "E",
      "title": "🔧 내 버전으로 바꾸기",
      "subtitle": "한 가지 기능을 더하고 결과 비교하기",
      "html": "<p>완성한 등장씬에 <b>새로운 엔트리 기능 한 가지</b>를 더해 보세요. 소리, 모양, 방향, 크기, 기다리기, 다른 이동 방법 등을 골라도 됩니다.</p><div class=\"activity\"><p>추가한 기능</p><input class=\"mini-in wide\" type=\"text\"><p>추가 전과 후에 달라진 점</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 확장 운영</div><p><b>빠른 학생</b> · 소리/모양/방향/크기를 추가하되 블록 수 경쟁으로 가지 않게 합니다.</p><p><b>성취기준</b> · 9정03-08 중심 · 알고리즘 단원과 순차 구조를 가볍게 연결</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · 추가 기능: 소리 재생. 달라진 점: “등장할 때 소리가 함께 나와 장면이 더 분명해졌다.”</p><p><b>인정 범위</b> · 실제로 새 기능을 추가하고 전후 차이를 설명하면 됩니다.</p></div>"
    }
  ],
  "extension": false,
  "wrapup": "<div class=\"topic-wrapup\"><b>01 핵심 정리</b><div class=\"summary-grid\"><div class=\"summary-item\"><b>프로그램</b><br>컴퓨터가 실행할 명령의 모음</div><div class=\"summary-item\"><b>오브젝트</b><br>코드에 따라 동작하는 대상</div><div class=\"summary-item\"><b>좌표</b><br>x는 좌우, y는 위아래 위치</div><div class=\"summary-item\"><b>순차 구조</b><br>명령을 정해진 순서대로 실행</div></div><p>처음의 시작 체크와 비교했을 때 지금 더 확실해진 것은?</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 주제 마무리</div><p><b>성취기준 연결</b> · 9정03-08 중심 · 알고리즘 단원과 순차 구조를 가볍게 연결</p><p><b>마무리 관찰</b> · 학생이 결과만 만들었는지, 핵심 개념을 자기 말로 설명할 수 있는지 확인합니다.</p></div></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 답안</b> · “x/y 좌표의 방향이 확실해졌고, 같은 블록도 순서를 바꾸면 결과가 달라질 수 있다는 것을 알았다.”</p></div>"
});

LESSONS.push({
  "id": "p02",
  "area": "prog",
  "no": "02",
  "title": "값을 저장하고 바꾸기",
  "subtitle": "프로그램이 값을 기억하게 만들자",
  "meta": {
    "time": "",
    "tool": "엔트리 (playentry.org)",
    "device": "컴퓨터",
    "prereq": "01",
    "concepts": "입력·출력·변수·초기화·값변화"
  },
  "sections": [
    {
      "key": "A",
      "title": "시작 체크 · 값을 기억하게 해 본 적 있나요?",
      "subtitle": "변수 경험과 초기화 감각 확인",
      "html": "<div class=\"hook\"><b>🧠 시작 체크</b><br>정답을 맞히는 시험이 아닙니다. 지금의 나를 가볍게 확인해 보세요.</div><div class=\"activity\"><p><b>엔트리에서 변수를 만들어 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"해봤다\">해봤다</option><option value=\"조금 기억난다\">조금 기억난다</option><option value=\"거의 처음이다\">거의 처음이다</option></select></div><div class=\"activity\"><p><b>클릭할 때 숫자가 1, 2, 3처럼 올라가게 만들어 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"해봤다\">해봤다</option><option value=\"본 적 있다\">본 적 있다</option><option value=\"처음이다\">처음이다</option></select></div><div class=\"activity\"><p><b>프로그램을 다시 시작했는데 숫자가 0이 아니라 이상한 값에서 시작한다면 무엇을 확인해야 할까요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"처음 값을 정하는 부분\">처음 값을 정하는 부분</option><option value=\"오브젝트 색\">오브젝트 색</option><option value=\"잘 모르겠다\">잘 모르겠다</option></select></div><div class=\"note\">이 주제 마지막에서 시작 체크를 다시 떠올려 봅니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 시작 체크 운영</div><p><b>확인</b> · 마지막 문항은 정답을 알려주기보다 수업 끝에 다시 보게 합니다.</p><p><b>오개념</b> · “변수=변하는 숫자”로만 기억하는 학생이 많습니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>진단 문항 안내</b> · 1~2번은 경험 확인이라 정답이 없습니다. 3번은 <b>“처음 값을 정하는 부분”</b>이 알맞습니다.</p></div>"
    },
    {
      "key": "B",
      "title": "입력한 값을 저장하고 다시 쓰기",
      "subtitle": "입력 · 출력 · 변수 연결",
      "html": "<div class=\"hook\"><b>상황</b> · 프로그램이 “닉네임이 뭐예요?”라고 물은 뒤, 잠시 후에도 그 닉네임을 다시 말하려면 어떻게 해야 할까요?</div>\n<div class=\"concept-box\"><b>입력</b>은 프로그램이 값을 받아들이는 것, <b>출력</b>은 결과를 보여 주는 것입니다. <b>변수</b>는 프로그램이 사용할 값을 이름 붙여 저장하는 공간입니다.</div>\n<div class=\"activity\"><b>🧩 짧게 만들어 보기</b><ol class=\"clean\"><li>닉네임을 묻고 대답을 기다립니다.</li><li>대답을 변수 <b>닉네임</b>에 저장합니다.</li><li>저장된 닉네임을 이용해 인사합니다.</li></ol><p>프로그램이 닉네임을 다시 사용할 수 있었던 이유는?</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 입력·변수 지도</div><p><b>핵심</b> · 입력값이 저장되어 나중에 다시 쓰이는 경험을 만듭니다.</p><p><b>발문</b> · “대답을 저장하지 않았다면 10초 뒤 다시 사용할 수 있을까?”</p><p><b>인정</b> · 문자열/숫자 자료형 명칭 암기보다 저장과 재사용 설명을 우선합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 답안</b> · “입력받은 닉네임을 변수에 저장했기 때문에 나중에 그 변수 값을 다시 사용할 수 있었다.”</p><p><b>인정 범위</b> · ‘변수에 저장 → 다시 사용’의 관계가 드러나면 인정합니다.</p></div>"
    },
    {
      "key": "C",
      "title": "정하기와 더하기는 다르다",
      "subtitle": "초기값과 값의 변화 추적",
      "html": "<div class=\"concept-box\"><b>변수 이름</b>은 저장 공간을 구분하는 이름이고, <b>변수 값</b>은 그 순간 저장되어 있는 내용입니다.</div>\n<table class=\"tbl\"><tr><th>블록의 뜻</th><th>변화</th></tr><tr><td>[반응수]를 10으로 정하기</td><td>기존 값과 관계없이 10이 됨</td></tr><tr><td>[반응수]에 10만큼 더하기</td><td>기존 값에 10을 더함</td></tr></table>\n<div class=\"activity\"><b>👀 값 추적</b><p>0 → +3 → +2 → 10으로 정하기 → +4 → 0으로 정하기</p><p>마지막 값: <input class=\"mini-in\" type=\"text\"></p></div>\n<div class=\"concept-box\"><b>초기화</b> · 프로그램을 시작할 때 필요한 값을 처음 상태로 정해 두는 것입니다.</div>\n<div class=\"quiz\" data-answer=\"1\"><div class=\"qtext\">반응수를 처음 0으로 만들 때 가장 알맞은 방법은?</div><div class=\"opts\"><div class=\"opt\">반응수에 0만큼 더하기</div><div class=\"opt\">반응수를 0으로 정하기</div><div class=\"opt\">반응수 숨기기</div></div><div class=\"feedback\"></div></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 정하기/더하기</div><p><b>발문</b> · “+0은 왜 초기화가 아닐까?”</p><p><b>예상 답</b> · 더하기는 기존 값에서 변화시키고 정하기는 현재 값을 새 값으로 바꿈.</p><p><b>주의</b> · 텍스트가 들어간 경우 더하기 블록의 동작을 ‘숫자는 무조건 덧셈’처럼 단정하지 않습니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 값 추적의 마지막 값은 <b>0</b>. 객관식은 <b>② 반응수를 0으로 정하기</b>.</p><p><b>설명</b> · ‘+0’은 기존 값을 그대로 두지만 ‘0으로 정하기’는 현재 값을 0으로 바꿉니다.</p></div>"
    },
    {
      "key": "D",
      "title": "🧩 직접 만들기 · 나만의 반응 카운터",
      "subtitle": "클릭할 때 값이 변하는 프로그램 만들기",
      "html": "<div class=\"hook\"><b>주제 고르기</b> · 좋아요 / 응원 / 에너지 / 팬 수 / 내가 정한 이름</div>\n<div class=\"activity\"><b>기능 미션</b><ul class=\"clean\"><li>변수 <b>닉네임</b>과 반응을 셀 변수 하나를 만든다.</li><li>시작하면 반응 수를 0으로 초기화한다.</li><li>닉네임을 입력받아 저장하고 인사에 사용한다.</li><li>오브젝트를 클릭하면 반응 수가 1 증가한다.</li><li>내가 정한 키를 누르면 반응 수를 0으로 되돌린다.</li></ul><p>내 반응 변수 이름: <input class=\"mini-in wide\" type=\"text\"></p></div>\n<div class=\"note\"><b>알아두기</b> · 여러 오브젝트가 같은 값을 함께 사용해야 할 때는 변수의 사용 범위를 확인합니다. 처음에는 한 오브젝트 안에서 정확히 저장하고 바꾸는 데 집중하세요.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 카운터 실습</div><p><b>막힘</b> · 값이 1,1,1이면 클릭 이벤트 안에서 정하기를 반복하는지 확인.</p><p><b>변수 범위</b> · 여러 오브젝트 공유가 필요할 때만 범위를 언급하고 용어 암기를 요구하지 않습니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · 변수 이름: “응원수”. 시작할 때 0으로 정하고, 캐릭터 클릭 시 1만큼 더하며, R키를 누르면 0으로 정하기.</p><p><b>관찰 기준</b> · 초기화와 누적 증가를 서로 다른 블록으로 정확히 구현했는지 확인합니다.</p></div>"
    },
    {
      "key": "E",
      "title": "🕵️ 오류 찾기 · 왜 계속 1일까?",
      "subtitle": "정하기와 더하기의 차이로 디버깅",
      "html": "<div class=\"code\">오브젝트를 클릭했을 때\n    [반응수]를 1로 정하기</div><p>여러 번 눌러도 1만 보입니다. 어떤 블록을 어떻게 바꾸면 1, 2, 3…으로 증가할까요?</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"activity\"><b>🔧 내 버전</b> · 한 번에 +2 또는 +5, 특정 키를 누르면 보너스, 다른 키를 누르면 감소 등 하나를 골라 바꿔 봅니다.<p>바꾼 규칙: <input class=\"mini-in wide\" type=\"text\"></p></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 디버깅/확장</div><p><b>평가 관찰</b> · 학생이 “정하기→더하기” 이유를 설명하는지 확인.</p><p><b>성취기준</b> · 9정03-08 중심 · 변수와 입력/출력을 문제 해결에 사용</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 클릭할 때마다 <b>[반응수]를 1로 정하기</b>가 아니라 <b>[반응수]에 1만큼 더하기</b>를 사용합니다.</p><p><b>확장 예시</b> · “스페이스 키를 누르면 +5”, “D키를 누르면 -1” 등 변화 규칙을 하나 추가.</p></div>"
    }
  ],
  "extension": false,
  "wrapup": "<div class=\"topic-wrapup\"><b>02 핵심 정리</b><div class=\"summary-grid\"><div class=\"summary-item\"><b>변수</b><br>값을 이름 붙여 저장</div><div class=\"summary-item\"><b>정하기</b><br>값을 새 값으로 바꿈</div><div class=\"summary-item\"><b>더하기</b><br>현재 값을 기준으로 변화</div><div class=\"summary-item\"><b>초기화</b><br>시작 상태를 정함</div></div><p>시작 체크의 질문으로 돌아가 봅시다. 프로그램이 이상한 값에서 시작한다면 먼저 무엇을 확인할까요?</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 주제 마무리</div><p><b>성취기준 연결</b> · 9정03-08 중심 · 변수와 입력/출력을 문제 해결에 사용</p><p><b>마무리 관찰</b> · 학생이 결과만 만들었는지, 핵심 개념을 자기 말로 설명할 수 있는지 확인합니다.</p></div></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 답안</b> · “프로그램 시작 시 변수를 어떤 값으로 <b>초기화(처음 값 정하기)</b>했는지 확인한다.”</p></div>"
});

LESSONS.push({
  "id": "p03",
  "area": "prog",
  "no": "03",
  "title": "조건을 판단하고 선택하기",
  "subtitle": "조건을 비교하고 상황에 맞는 행동을 고르게 하자",
  "meta": {
    "time": "",
    "tool": "엔트리 (playentry.org)",
    "device": "컴퓨터",
    "prereq": "02",
    "concepts": "비교·논리·참거짓·선택·중첩선택"
  },
  "sections": [
    {
      "key": "A",
      "title": "시작 체크 · 조건을 읽어 볼까요?",
      "subtitle": "참·거짓과 논리 감각 확인",
      "html": "<div class=\"hook\"><b>🧠 시작 체크</b><br>정답을 맞히는 시험이 아닙니다. 지금의 나를 가볍게 확인해 보세요.</div><div class=\"activity\"><p><b>“점수 > 80”의 결과는 무엇일까요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"숫자 하나\">숫자 하나</option><option value=\"참 또는 거짓\">참 또는 거짓</option><option value=\"항상 80\">항상 80</option></select></div><div class=\"activity\"><p><b>두 조건을 “그리고” 또는 “또는”으로 묶어 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"해봤다\">해봤다</option><option value=\"조금 기억난다\">조금 기억난다</option><option value=\"거의 처음이다\">거의 처음이다</option></select></div><div class=\"activity\"><p><b>상황에 따라 프로그램이 서로 다르게 행동하도록 만들어 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"해봤다\">해봤다</option><option value=\"본 적 있다\">본 적 있다</option><option value=\"처음이다\">처음이다</option></select></div><div class=\"note\">이 주제 마지막에서 시작 체크를 다시 떠올려 봅니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 시작 체크 운영</div><p><b>목적</b> · 03은 밀도가 높으므로 시작에서 학생의 비교/논리 경험을 빠르게 파악합니다.</p><p><b>운영</b> · 한 번에 모두 끝낼 필요 없이 PART 1과 PART 2 사이에서 끊을 수 있습니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>진단 문항 안내</b> · 1번은 <b>“참 또는 거짓”</b>이 정답입니다. 2~3번은 경험 확인이라 정답이 없습니다.</p></div>"
    },
    {
      "key": "B",
      "title": "PART 1 · 조건을 판단하기",
      "subtitle": "산술 · 비교 · 참/거짓",
      "html": "<div class=\"concept-box\"><b>산술 연산</b>은 값을 계산하고, <b>비교 연산</b>은 두 값을 비교해 <b>참 또는 거짓</b>을 만듭니다.</div>\n<div class=\"mini-grid\"><div>7 + 3 → <b>10</b></div><div>7 &gt; 3 → <b>참</b></div><div>7 = 3 → <b>거짓</b></div><div>7을 3으로 나눈 나머지 → <b>1</b></div></div>\n<div class=\"activity\"><b>👀 경계값 읽기</b><p>규칙이 “키가 140 이상이면 가능”입니다. 코드가 <span class=\"code\">키 &gt; 140</span>이라면 키가 정확히 140일 때 결과는?</p><input class=\"mini-in wide\" type=\"text\"></div>\n<div class=\"note\">조건이 바뀌는 기준 바로 근처의 값은 나중에 테스트할 때 특히 중요합니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 PART 1 비교</div><p><b>핵심</b> · 산술은 값, 비교는 참/거짓을 만든다는 차이를 분명히 합니다.</p><p><b>발문</b> · “정확히 140은 >140에서 참인가?”</p><p><b>오개념</b> · ‘이상’과 ‘초과’를 자연어와 비교 기호로 연결합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 키가 정확히 140이면 <b>140 &gt; 140은 거짓</b>이므로 해당 조건은 만족하지 않습니다. “140 이상” 규칙을 표현하려면 <b>140도 포함</b>되어야 합니다.</p></div>"
    },
    {
      "key": "C",
      "title": "PART 1 · 여러 조건을 함께 판단하기",
      "subtitle": "그리고(AND) · 또는(OR) · 아니다(NOT)",
      "html": "<div class=\"concept-box\"><b>그리고(AND)</b>는 조건이 모두 참일 때 참, <b>또는(OR)</b>은 하나 이상 참이면 참입니다. <b>아니다(NOT)</b>는 참과 거짓을 뒤집습니다.</div>\n<table class=\"tbl\"><tr><th>이용권</th><th>안전교육</th><th>AND 결과</th><th>OR 결과</th></tr><tr><td>✅</td><td>✅</td><td>참</td><td>참</td></tr><tr><td>✅</td><td>❌</td><td>거짓</td><td>참</td></tr><tr><td>❌</td><td>✅</td><td>거짓</td><td>참</td></tr><tr><td>❌</td><td>❌</td><td>거짓</td><td>거짓</td></tr></table>\n<div class=\"quiz\" data-answer=\"0\"><div class=\"qtext\">“이용권도 있고 안전교육도 완료해야 입장”이라는 규칙에 알맞은 논리 연산은?</div><div class=\"opts\"><div class=\"opt\">그리고(AND)</div><div class=\"opt\">또는(OR)</div><div class=\"opt\">아니다(NOT)</div></div><div class=\"feedback\"></div></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 논리 연산</div><p><b>추천</b> · 4가지 조합을 학생 손으로 빠르게 판정하게 합니다. 진리표 이름 암기는 필요 없습니다.</p><p><b>발문</b> · “둘 다 필요하면 AND일까 OR일까?”</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · <b>① 그리고(AND)</b>. 이용권과 안전교육 두 조건이 모두 참이어야 하기 때문입니다.</p></div>"
    },
    {
      "key": "D",
      "title": "PART 2 · 판단에 따라 선택하기",
      "subtitle": "단일 선택 · 양자 선택 · 중첩 선택",
      "html": "<div class=\"concept-box\"><b>선택 구조</b>는 조건의 결과에 따라 실행할 명령을 고르는 구조입니다.</div>\n<div class=\"mini-grid\"><div><b>단일 선택</b><br>조건이 참일 때만 행동</div><div><b>양자 선택</b><br>참/거짓에 따라 두 길 중 하나</div><div><b>중첩 선택</b><br>선택 구조 안에서 다시 조건을 판단</div></div>\n<div class=\"activity\"><b>상황 읽기</b><p>① 이용권과 안전교육이 모두 완료되면 입장<br>② 이용권은 있지만 교육이 미완료면 “교육 먼저”<br>③ 이용권이 없으면 “이용권 먼저”</p><p>한 번의 참/거짓만으로 세 상황을 모두 구분할 수 있을까요? 필요한 구조를 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 PART 2 선택</div><p><b>핵심</b> · 중첩 자체보다 왜 한 번의 선택으로 구분이 부족한지를 이해시키세요.</p><p><b>막힘</b> · 세 상황을 먼저 말로 나눈 뒤 블록을 고르게 합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 답안</b> · <b>중첩 선택</b>이 필요합니다. 예: 먼저 “이용권이 있는가?”를 판단하고, 있다면 그 안에서 “안전교육을 완료했는가?”를 다시 판단합니다.</p><p><b>인정 범위</b> · 세 상황을 두 번 이상의 조건 판단으로 구분할 수 있음을 설명하면 인정합니다.</p></div>"
    },
    {
      "key": "E",
      "title": "🧩 직접 만들기 · 축제 어트랙션 입장 판정기",
      "subtitle": "논리 연산과 중첩 선택을 실제 규칙에 적용",
      "html": "<div class=\"hook\"><b>어트랙션 고르기</b> · VR / 미니 놀이기구 / 공포 체험 / 레이싱 / 직접 정하기</div>\n<div class=\"activity\"><b>필수 기능</b><ul class=\"clean\"><li>이용권 상태와 안전교육 상태를 입력 또는 변수로 준비한다.</li><li><b>그리고</b>를 사용해 두 조건이 모두 충족됐는지 판단한다.</li><li>충족되지 않았을 때 이유를 다시 구분하는 <b>중첩 선택</b>을 한 번 사용한다.</li><li>서로 다른 입력을 3가지 이상 시험한다.</li></ul><p>내 어트랙션 이름: <input class=\"mini-in wide\" type=\"text\"></p></div>\n<table class=\"tbl\"><tr><th>테스트</th><th>이용권</th><th>안전교육</th><th>예상 결과</th><th>실제 결과</th></tr><tr><td>1</td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td></tr><tr><td>2</td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td></tr><tr><td>3</td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td></tr></table>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 메인 실습</div><p><b>점검</b> · 테스트 3개는 서로 다른 조건 조합으로 하게 합니다.</p><p><b>성취기준</b> · 9정03-06 핵심 · 논리 연산과 중첩 제어 구조</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 테스트 답안</b> · ① 이용권 있음/교육 완료 → “입장 가능” ② 이용권 있음/교육 미완료 → “교육 먼저” ③ 이용권 없음/교육 완료 또는 미완료 → “이용권 먼저”.</p><p><b>관찰 기준</b> · AND로 기본 입장 조건을 판단하고, 실패 원인을 중첩 선택으로 다시 구분하는지 확인합니다.</p></div>"
    },
    {
      "key": "F",
      "title": "🕵️ 경계값 버그 잡기",
      "subtitle": "비교 기호 하나가 결과를 바꾸는 순간",
      "html": "<p>규칙은 <b>키 140cm 이상</b>이면 가능인데 코드에는 <span class=\"code\">키 &gt; 140</span>이라고 되어 있습니다.</p><div class=\"activity\"><p>139, 140, 141을 넣었을 때 각각 어떤 결과가 나올지 확인하고, 규칙과 다른 값이 무엇인지 적어 보세요.</p><textarea class=\"write-area\" rows=\"3\"></textarea></div><div class=\"note\">🔧 내 버전 · 규칙 하나를 추가하거나 AND를 OR로 바꾸어 결과가 어떻게 달라지는지 비교해 보세요.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 경계값</div><p><b>연결</b> · 08 디버깅의 경계값 테스트에 자연스럽게 이어집니다.</p><p><b>정답</b> · 140에서 규칙과 코드가 어긋남; ≥로 수정.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 139 → 불가, 140 → 코드상 불가(규칙과 다름), 141 → 가능. 문제는 <b>140</b>에서 드러납니다. 비교를 <b>&gt;= (크거나 같다)</b> 의미가 되도록 수정해야 합니다.</p></div>"
    }
  ],
  "extension": false,
  "wrapup": "<div class=\"topic-wrapup\"><b>03 핵심 정리</b><div class=\"summary-grid\"><div class=\"summary-item\"><b>비교</b><br>참/거짓을 만듦</div><div class=\"summary-item\"><b>논리</b><br>여러 조건을 결합</div><div class=\"summary-item\"><b>선택</b><br>조건에 따라 실행을 고름</div><div class=\"summary-item\"><b>중첩 선택</b><br>선택 안에서 다시 판단</div></div><p>처음보다 더 잘 설명할 수 있게 된 것 한 가지</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 주제 마무리</div><p><b>성취기준 연결</b> · 9정03-06 핵심 · 논리 연산과 중첩 제어 구조</p><p><b>마무리 관찰</b> · 학생이 결과만 만들었는지, 핵심 개념을 자기 말로 설명할 수 있는지 확인합니다.</p></div></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 답안</b> · “비교 연산은 참/거짓을 만들고, 논리 연산은 여러 조건을 묶으며, 선택 구조는 그 결과에 따라 실행할 행동을 고른다.”</p></div>"
});

LESSONS.push({
  "id": "p04",
  "area": "prog",
  "no": "04",
  "title": "반복하고 무작위로 바꾸기",
  "subtitle": "같은 일을 간단하게 반복하고 매번 다른 결과도 만들어 보자",
  "meta": {
    "time": "",
    "tool": "엔트리 (playentry.org)",
    "device": "컴퓨터",
    "prereq": "03",
    "concepts": "반복·조건반복·무작위·종료조건"
  },
  "sections": [
    {
      "key": "A",
      "title": "시작 체크 · 반복과 무작위",
      "subtitle": "반복 방법을 먼저 예상하기",
      "html": "<div class=\"hook\"><b>🧠 시작 체크</b><br>정답을 맞히는 시험이 아닙니다. 지금의 나를 가볍게 확인해 보세요.</div><div class=\"activity\"><p><b>같은 블록을 20번 실행하려면 블록을 20개 복사해야 할까요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"아니다. 반복을 쓸 수 있다\">아니다. 반복을 쓸 수 있다</option><option value=\"그렇다\">그렇다</option><option value=\"잘 모르겠다\">잘 모르겠다</option></select></div><div class=\"activity\"><p><b>“5번 반복”과 “정답을 맞힐 때까지 반복”은 같은 반복일까요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"다르다\">다르다</option><option value=\"같다\">같다</option><option value=\"잘 모르겠다\">잘 모르겠다</option></select></div><div class=\"activity\"><p><b>무작위 수를 사용해 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"해봤다\">해봤다</option><option value=\"조금 기억난다\">조금 기억난다</option><option value=\"거의 처음이다\">거의 처음이다</option></select></div><div class=\"note\">이 주제 마지막에서 시작 체크를 다시 떠올려 봅니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 시작 체크</div><p><b>발문</b> · “횟수를 미리 알 수 없는 반복은 무엇을 기준으로 멈춰야 할까?”</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>진단 문항 정답</b> · 1번 <b>“아니다. 반복을 쓸 수 있다”</b>, 2번 <b>“다르다”</b>. 3번은 경험 확인입니다.</p></div>"
    },
    {
      "key": "B",
      "title": "반복에는 멈추는 기준이 있다",
      "subtitle": "횟수 반복과 조건 반복 구분",
      "html": "<div class=\"mini-grid\"><div><b>횟수 반복</b><br>몇 번 할지 미리 정해짐</div><div><b>조건 반복</b><br>특정 상태가 될 때까지 계속</div></div>\n<div class=\"activity\"><b>어떤 반복?</b><p>춤 동작 정확히 8번 / 암호가 맞을 때까지 묻기 / 목적지에 닿을 때까지 이동</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"각 상황에 알맞은 반복 방법을 적어 보세요.\"></textarea></div>\n<div class=\"concept-box\"><b>반복 구조</b>는 같은 명령이나 명령 묶음을 되풀이하는 구조입니다. 반복할 횟수 또는 멈출 조건을 분명히 해야 합니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 반복 구분</div><p><b>핵심</b> · 횟수 반복/조건 반복을 블록 이름보다 ‘멈추는 기준’으로 구분합니다.</p><p><b>오개념</b> · 조건 반복을 무한 반복과 동일시하지 않도록 합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 답안</b> · “춤 동작 정확히 8번” → <b>횟수 반복</b>. “암호가 맞을 때까지 묻기” → <b>조건 반복</b>. “목적지에 닿을 때까지 이동” → <b>조건 반복</b>.</p></div>"
    },
    {
      "key": "C",
      "title": "무작위로 매번 다른 결과 만들기",
      "subtitle": "범위를 읽고 반복과 결합",
      "html": "<div class=\"concept-box\"><b>무작위 수</b>는 정한 범위 안에서 실행할 때마다 달라질 수 있는 값을 만듭니다.</div>\n<div class=\"quiz\" data-answer=\"3\"><div class=\"qtext\">무작위 수 1~6에서 나올 수 없는 값은?</div><div class=\"opts\"><div class=\"opt\">1</div><div class=\"opt\">4</div><div class=\"opt\">6</div><div class=\"opt\">7</div></div><div class=\"feedback\"></div></div><div class=\"activity\"><b>🏃 미니 실습 · 랜덤 레이스</b><p>같은 횟수만큼 반복하면서 매번 이동 거리를 무작위로 정해 보세요. 세 번 실행했을 때 결과가 같았나요?</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 무작위</div><p><b>실습</b> · 랜덤 레이스는 3번 실행해 결과가 달라질 수 있음을 눈으로 확인.</p><p><b>주의</b> · 무작위는 ‘아무 값이나’가 아니라 정한 범위 안입니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 객관식은 <b>④ 7</b>. 1~6 범위에는 1과 6이 포함됩니다.</p><p><b>실습 응답</b> · 세 번 실행 결과는 <b>달라질 수 있습니다</b>. 우연히 같은 결과가 나올 수도 있으므로 “반드시 다르다”는 답은 피합니다.</p></div>"
    },
    {
      "key": "D",
      "title": "🧩 직접 만들기 · 업다운 숫자 챌린지",
      "subtitle": "무작위 정답과 조건 반복 결합",
      "html": "<div class=\"activity\"><b>필수 기능</b><ul class=\"clean\"><li>정답 변수에 1~50 중 무작위 수를 저장한다.</li><li>사용자에게 수를 입력받는다.</li><li>입력이 정답보다 작거나 큰지 비교해 UP/DOWN을 알려 준다.</li><li>정답을 맞힐 때까지 질문을 반복한다.</li><li>정답을 맞히면 반복이 끝난다.</li></ul></div>\n<div class=\"activity\"><b>👀 예측</b><p>정답이 23이고 입력이 17이라면 어떤 메시지가 나와야 할까요?</p><input class=\"mini-in wide\" type=\"text\"></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 업다운</div><p><b>지도</b> · 정답 맞히기보다 조건 반복과 비교를 조합하는 구조가 핵심입니다.</p><p><b>막힘</b> · 먼저 “언제 끝나야 하지?”를 말하게 합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 정답이 23이고 입력이 17이면 입력값이 더 작으므로 <b>“UP” 또는 “더 큰 수를 입력하세요”</b>가 알맞습니다.</p></div>"
    },
    {
      "key": "E",
      "title": "🕵️ 왜 정답인데도 계속 물어볼까?",
      "subtitle": "반복 종료 조건 디버깅",
      "html": "<div class=\"code\">계속 반복하기\n    대답을 입력받기\n    만약 대답 = 정답 이면\n        “정답!” 말하기\n    아니면\n        UP 또는 DOWN 말하기</div><p>정답을 맞혀도 질문이 계속됩니다. <b>언제 반복을 멈춰야 하는지</b> 생각해 수정 방법을 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"activity\"><b>🔧 내 버전</b> · 시도 횟수 세기 / 범위 바꾸기 / 기회 제한 / 메시지 바꾸기 중 하나를 선택해 확장합니다.<p>내가 바꾼 것: <input class=\"mini-in wide\" type=\"text\"></p></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 종료 버그</div><p><b>발문</b> · “정답이라고 말한 뒤에도 왜 반복 블록은 자기 일을 계속할까?”</p><p><b>성취기준</b> · 9정03-06, 9정03-08 · 반복/선택 구조를 문제 해결에 결합</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 답안</b> · 정답을 맞힌 조건 안에서 <b>반복을 중단</b>하거나, 처음부터 <b>정답을 맞힐 때까지 반복</b>하는 구조로 바꿉니다.</p><p><b>확장 예시</b> · 시도횟수 변수를 0으로 초기화하고 질문할 때마다 1 증가.</p></div>"
    },
    {
      "key": "F",
      "title": "🚀 더 해보기 · 반복 속 반복",
      "subtitle": "빠른 학생을 위한 선택 확장",
      "html": "<p>반복 안에 또 반복을 넣으면 격자 무늬, 도형 패턴, 구구단 표처럼 규칙적인 구조를 만들 수 있습니다.</p><div class=\"activity\"><p>중첩 반복으로 만들어 보고 싶은 패턴이나 출력</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 확장</div><p><b>선택</b> · 중첩 반복은 빠른 학생만. 필수 개념으로 평가하지 않습니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · “바깥 반복은 3줄, 안쪽 반복은 한 줄에 4칸을 이동해 3×4 격자 만들기”, “2~9단을 바깥 반복, 1~9 곱을 안쪽 반복으로 출력”.</p><p><b>관찰 기준</b> · 반복 안에 반복이 필요한 이유를 설명하면 충분합니다.</p></div>"
    }
  ],
  "extension": false,
  "wrapup": "<div class=\"topic-wrapup\"><b>04 핵심 정리</b><div class=\"summary-grid\"><div class=\"summary-item\"><b>횟수 반복</b><br>정해진 횟수만큼</div><div class=\"summary-item\"><b>조건 반복</b><br>조건을 만족할 때까지</div><div class=\"summary-item\"><b>무작위</b><br>범위 안에서 달라지는 값</div><div class=\"summary-item\"><b>종료</b><br>언제 멈출지 확인</div></div><p>시작 체크와 비교해 반복을 선택할 때 가장 먼저 보는 것은?</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 주제 마무리</div><p><b>성취기준 연결</b> · 9정03-06, 9정03-08 · 반복/선택 구조를 문제 해결에 결합</p><p><b>마무리 관찰</b> · 학생이 결과만 만들었는지, 핵심 개념을 자기 말로 설명할 수 있는지 확인합니다.</p></div></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 답안</b> · “몇 번 해야 하는지 미리 정해졌는지, 아니면 <b>어떤 조건이 될 때 멈춰야 하는지</b>를 먼저 본다.”</p></div>"
});

LESSONS.push({
  "id": "p05",
  "area": "prog",
  "no": "05",
  "title": "사건에 반응하고 서로 연결하기",
  "subtitle": "클릭·키·신호로 여러 오브젝트를 움직여 보자",
  "meta": {
    "time": "",
    "tool": "엔트리 (playentry.org)",
    "device": "컴퓨터",
    "prereq": "04",
    "concepts": "이벤트·신호·오브젝트·장면"
  },
  "sections": [
    {
      "key": "A",
      "title": "시작 체크 · 무엇이 코드를 시작하게 할까?",
      "subtitle": "클릭·키·신호 경험 확인",
      "html": "<div class=\"hook\"><b>🧠 시작 체크</b><br>정답을 맞히는 시험이 아닙니다. 지금의 나를 가볍게 확인해 보세요.</div><div class=\"activity\"><p><b>오브젝트를 클릭했을 때 코드가 시작되게 해 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"해봤다\">해봤다</option><option value=\"본 적 있다\">본 적 있다</option><option value=\"처음이다\">처음이다</option></select></div><div class=\"activity\"><p><b>한 오브젝트의 행동 때문에 다른 오브젝트가 움직이게 해 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"해봤다\">해봤다</option><option value=\"조금 기억난다\">조금 기억난다</option><option value=\"거의 처음이다\">거의 처음이다</option></select></div><div class=\"activity\"><p><b>엔트리 작품에 장면을 2개 이상 만들어 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"해봤다\">해봤다</option><option value=\"본 적 있다\">본 적 있다</option><option value=\"처음이다\">처음이다</option></select></div><div class=\"note\">이 주제 마지막에서 시작 체크를 다시 떠올려 봅니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 시작 체크</div><p><b>목적</b> · ‘클릭 이벤트 경험’과 ‘여러 오브젝트 연결 경험’을 구분해 봅니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>진단 문항 안내</b> · 모두 경험 확인 문항으로 정답이 없습니다. 학생의 이벤트·신호·장면 경험 정도만 확인합니다.</p></div>"
    },
    {
      "key": "B",
      "title": "사건이 코드를 시작한다",
      "subtitle": "이벤트와 오브젝트 코드 소유 확인",
      "html": "<div class=\"concept-box\"><b>이벤트</b>는 어떤 코드가 실행되기 시작하는 사건입니다. 시작하기 버튼, 오브젝트 클릭, 특정 키 누르기, 신호 받기 등이 이벤트가 될 수 있습니다.</div>\n<div class=\"activity\"><b>🧩 내 캐릭터 리모컨</b><ul class=\"clean\"><li>왼쪽/오른쪽 키로 이동</li><li>스페이스 키로 특별 동작</li><li>오브젝트 클릭으로 말하기</li></ul><p>어떤 이벤트가 어떤 동작을 시작하는지 한 줄로 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>\n<div class=\"note\"><b>중요</b> · 모든 블록은 특정 오브젝트에 들어 있습니다. 코드를 볼 때 “이 코드는 누구 코드인가?”를 먼저 확인하세요.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 이벤트</div><p><b>가장 중요한 발문</b> · “지금 이 코드는 누구 코드야?”</p><p><b>오개념</b> · 블록 조립소가 작품 전체 코드라고 생각하지 않게 오브젝트 소유를 반복 확인합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 답안</b> · “왼쪽 키를 누르면 왼쪽으로 이동한다 / 오른쪽 키를 누르면 오른쪽으로 이동한다 / 스페이스 키를 누르면 특별 동작한다 / 오브젝트를 클릭하면 말한다.”</p><p><b>핵심</b> · ‘사건(이벤트) → 시작되는 동작’의 대응이 맞으면 표현은 자유롭게 인정합니다.</p></div>"
    },
    {
      "key": "C",
      "title": "신호로 여러 오브젝트 연결하기",
      "subtitle": "보내는 쪽과 받는 쪽 구분",
      "html": "<div class=\"concept-box\"><b>신호</b>는 어떤 오브젝트가 원하는 때에 다른 오브젝트의 코드가 동작할 타이밍을 알려 주는 기능입니다.</div>\n<div class=\"code\">🎤 진행자 코드\n“공연 시작!” 말하기\n[공연시작] 신호 보내기\n\n🕺 공연자 코드\n[공연시작] 신호를 받았을 때 → 춤추기\n\n✨ 조명 코드\n[공연시작] 신호를 받았을 때 → 효과 바꾸기</div>\n<div class=\"quiz\" data-answer=\"1\"><div class=\"qtext\">신호를 보냈는데 한 오브젝트만 반응하지 않을 때 먼저 확인할 것은?</div><div class=\"opts\"><div class=\"opt\">오브젝트 색</div><div class=\"opt\">받는 신호 이름과 그 오브젝트의 코드</div><div class=\"opt\">배경 음악</div></div><div class=\"feedback\"></div></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 신호</div><p><b>핵심</b> · 보내는 오브젝트와 받는 오브젝트의 역할을 분리.</p><p><b>발문</b> · “같은 신호를 받는 다른 오브젝트는?”</p><p><b>트러블</b> · 신호 이름 오타, 잘못된 오브젝트 코드가 가장 흔합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · <b>② 받는 신호 이름과 그 오브젝트의 코드</b>. 보내는 신호와 받는 신호 이름이 같은지, 반응하지 않는 오브젝트에 수신 코드가 들어 있는지 확인합니다.</p></div>"
    },
    {
      "key": "D",
      "title": "🧩 직접 만들기 · 나만의 축제 무대 연출",
      "subtitle": "3개 이상의 오브젝트가 같은 사건에 반응",
      "html": "<div class=\"hook\"><b>역할 예시</b> · 진행자 / 공연자 / 댄서 / 조명 / 효과 오브젝트</div>\n<div class=\"activity\"><b>필수 기능</b><ul class=\"clean\"><li>오브젝트 3개 이상을 준비하고 역할을 정한다.</li><li>진행자의 클릭 또는 키 이벤트가 공연 시작을 만든다.</li><li>진행자가 신호를 보내고, 두 오브젝트 이상이 그 신호를 받아 서로 다른 행동을 한다.</li><li>각 코드 예시 옆에 <b>누구 코드인지</b> 메모한다.</li></ul><p>내 무대의 오브젝트와 역할</p><textarea class=\"write-area\" rows=\"3\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 무대 연출</div><p><b>운영</b> · 결과물 화려함보다 같은 신호에 서로 다른 오브젝트가 반응하는지 관찰.</p><p><b>시간</b> · 장면은 기본 신호 활동이 된 뒤 추가합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · “진행자: 클릭 시 공연시작 신호 보내기 / 가수: 신호를 받으면 노래·말하기 / 댄서: 신호를 받으면 이동·회전 / 조명: 신호를 받으면 모양 또는 색 효과 변화.”</p><p><b>관찰 기준</b> · 오브젝트 3개 이상, 동일 신호 수신 2개 이상, 각기 다른 반응, 코드 소유가 구분되어 있으면 됩니다.</p></div>"
    },
    {
      "key": "E",
      "title": "장면으로 무대를 나누기",
      "subtitle": "필요한 오브젝트와 코드를 장면별로 구성",
      "html": "<div class=\"concept-box\"><b>장면</b>은 오브젝트가 존재하는 공간입니다. 다른 장면으로 넘어가면 그 장면에 필요한 오브젝트와 코드로 내용이 이어집니다.</div>\n<div class=\"activity\"><b>최소 2장면</b><p>대기 장면 → 공연 장면처럼 나눠 보세요. 빠른 학생은 엔딩 장면을 더해도 됩니다.</p><p>장면을 나누는 이유</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>\n<div class=\"note\">🔧 내 버전 · 앵콜 신호, 키보드 효과, 모양 변화, 두 번째 신호 중 2가지 이상을 골라 추가해 보세요.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 장면</div><p><b>개념</b> · 장면을 바꾸면 이전 장면의 오브젝트/코드가 다음 장면에 그대로 영향을 주는 것이 아님을 확인합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 답안</b> · “대기 화면과 공연 화면에 필요한 오브젝트가 다르고, 장면별 코드를 정리하면 작품의 흐름과 관리가 쉬워지기 때문이다.”</p><p><b>인정 범위</b> · 내용 구분, 오브젝트 관리, 이야기 흐름 중 하나를 설명하면 인정합니다.</p></div>"
    },
    {
      "key": "F",
      "title": "🕵️ 신호 이름이 다르면?",
      "subtitle": "이벤트·신호·오브젝트를 체계적으로 점검",
      "html": "<div class=\"code\">🎤 진행자: [공연시작] 신호 보내기\n🕺 댄서: [앵콜] 신호를 받았을 때 춤추기</div><p>댄서가 움직이지 않는 이유와 고칠 방법은?</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"activity\"><b>점검 순서</b><br>① 누구 코드? → ② 어떤 사건이 시작? → ③ 어떤 신호를 보내거나 기다림? → ④ 신호 이름이 정확히 같음?</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 디버깅</div><p><b>점검 순서</b> · 오브젝트 → 이벤트 → 신호 이름 순으로 좁히는 습관을 만듭니다.</p><p><b>성취기준</b> · 9정03-08 · 이벤트와 신호로 여러 오브젝트의 실행을 구성</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 진행자는 <b>공연시작</b>을 보내는데 댄서는 <b>앵콜</b>을 기다리므로 신호 이름이 다릅니다. 둘 중 하나를 수정해 <b>같은 신호 이름</b>으로 맞춥니다.</p></div>"
    }
  ],
  "extension": false,
  "wrapup": "<div class=\"topic-wrapup\"><b>05 핵심 정리</b><div class=\"summary-grid\"><div class=\"summary-item\"><b>이벤트</b><br>코드를 시작하는 사건</div><div class=\"summary-item\"><b>신호</b><br>다른 코드에 시작 타이밍 전달</div><div class=\"summary-item\"><b>오브젝트</b><br>코드가 들어 있는 대상</div><div class=\"summary-item\"><b>장면</b><br>내용을 나누는 공간</div></div><p>처음보다 “여러 오브젝트 연결”을 어떻게 설명할 수 있나요?</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 주제 마무리</div><p><b>성취기준 연결</b> · 9정03-08 · 이벤트와 신호로 여러 오브젝트의 실행을 구성</p><p><b>마무리 관찰</b> · 학생이 결과만 만들었는지, 핵심 개념을 자기 말로 설명할 수 있는지 확인합니다.</p></div></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 답안</b> · “이벤트가 코드를 시작하고, 한 오브젝트가 신호를 보내면 다른 오브젝트들이 같은 신호를 받아 각자의 코드를 실행할 수 있다.”</p></div>"
});

LESSONS.push({
  "id": "p06",
  "area": "prog",
  "no": "06",
  "title": "리스트로 여러 값 다루기",
  "subtitle": "여러 값을 순서대로 저장하고 다시 꺼내 사용해 보자",
  "meta": {
    "time": "",
    "tool": "엔트리 (playentry.org)",
    "device": "컴퓨터",
    "prereq": "05",
    "concepts": "리스트·순서저장·항목·항목수·수정·삭제"
  },
  "sections": [
    {
      "key": "A",
      "title": "시작 체크 · 여러 기록을 남기려면?",
      "subtitle": "변수와 리스트의 차이 예상",
      "html": "<div class=\"hook\"><b>🧠 시작 체크</b><br>정답을 맞히는 시험이 아닙니다. 지금의 나를 가볍게 확인해 보세요.</div><div class=\"activity\"><p><b>변수 하나에 “여름”→“고양이”→“집”을 차례로 정하면 마지막에 남는 값은?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"집\">집</option><option value=\"세 값 모두\">세 값 모두</option><option value=\"잘 모르겠다\">잘 모르겠다</option></select></div><div class=\"activity\"><p><b>엔트리 리스트를 사용해 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"사용해봤다\">사용해봤다</option><option value=\"본 것 같다\">본 것 같다</option><option value=\"처음이다\">처음이다</option></select></div><div class=\"activity\"><p><b>[떡볶이, 피자, 햄버거]에서 두 번째 항목은?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"떡볶이\">떡볶이</option><option value=\"피자\">피자</option><option value=\"햄버거\">햄버거</option></select></div><div class=\"note\">이 주제 마지막에서 시작 체크를 다시 떠올려 봅니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 시작 체크</div><p><b>핵심 진단</b> · 변수에 새 값을 정하면 이전 값이 덮어써진다는 것을 알고 있는지 확인.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>진단 문항 정답</b> · 1번 <b>집</b>, 3번 <b>피자</b>. 2번은 경험 확인입니다.</p></div>"
    },
    {
      "key": "B",
      "title": "변수 하나로는 이전 기록이 남지 않는다",
      "subtitle": "리스트가 필요한 이유부터 이해",
      "html": "<div class=\"code\">[오늘선택]을 “여름”으로 정하기\n[오늘선택]을 “고양이”로 정하기\n[오늘선택]을 “집”으로 정하기</div><p>마지막에 변수에 남는 값은 <b>집</b>입니다. 세 선택을 모두 남기고 싶다면 다른 저장 방법이 필요합니다.</p>\n<div class=\"concept-box\"><b>리스트</b>는 여러 값을 <b>순서대로 저장</b>하고 필요한 항목을 다시 사용할 수 있는 자료 구조입니다.</div>\n<table class=\"tbl\"><tr><th>변수</th><th>리스트</th></tr><tr><td>현재 값 하나를 저장할 때 편리</td><td>여러 값을 순서대로 저장하고 관리할 때 편리</td></tr><tr><td>기분 = 좋음</td><td>기분기록 = [좋음, 보통, 피곤]</td></tr></table>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 변수 vs 리스트</div><p><b>표현</b> · “리스트는 큰 변수”만으로 설명하지 않습니다. 저장 목적과 순서성을 강조합니다.</p><p><b>발문</b> · “현재 기분 하나와 일주일 기분 기록은 같은 저장 방법이 좋을까?”</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>확인 답안</b> · 마지막에 변수에 남는 값은 <b>집</b>. 세 값을 모두 순서대로 보관하려면 <b>리스트</b>가 적절합니다.</p></div>"
    },
    {
      "key": "C",
      "title": "항목에는 순서와 개수가 있다",
      "subtitle": "추가 · 특정 번째 항목 · 항목 수",
      "html": "<div class=\"code\">간식목록 = [떡볶이, 붕어빵, 피자, 아이스크림]</div>\n<div class=\"activity\"><b>👀 먼저 예상하기</b><p>1번째 항목: <input class=\"mini-in\">　3번째 항목: <input class=\"mini-in\">　항목 수: <input class=\"mini-in\"></p><p>“핫도그”를 리스트에 추가하면 몇 번째가 될까요? <input class=\"mini-in\"></p></div>\n<div class=\"concept-box\">엔트리의 리스트에서는 <b>[리스트]의 (1)번째 항목</b>, <b>(값)을 [리스트]에 추가하기</b>, <b>[리스트] 항목 수</b> 같은 블록으로 값을 꺼내고 추가하고 개수를 확인할 수 있습니다.</div>\n<div class=\"activity\"><b>30초 리스트 추적</b><p>[A, B, C] → D 추가 → 2번째를 X로 바꾸기 → 1번째 삭제</p><p>마지막 리스트를 적어 보세요.</p><input class=\"mini-in wide\" type=\"text\"></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 순서/항목 수</div><p><b>오개념</b> · 엔트리 리스트의 첫 항목은 1번째입니다.</p><p><b>발문</b> · “지금 필요한 게 값, 몇 번째, 개수 중 무엇이지?”</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 1번째 <b>떡볶이</b>, 3번째 <b>피자</b>, 항목 수 <b>4</b>, 핫도그 추가 후 <b>5번째</b>.</p><p><b>리스트 추적</b> · [A, B, C] → D 추가 = [A, B, C, D] → 2번째를 X로 수정 = [A, X, C, D] → 1번째 삭제 = <b>[X, C, D]</b>.</p></div>"
    },
    {
      "key": "D",
      "title": "🧩 직접 만들기 · 나의 밸런스 선택 기록기",
      "subtitle": "리스트 하나에 선택이 차곡차곡 쌓이는 경험",
      "html": "<div class=\"hook\"><b>질문 예시</b> · 평생 여름 vs 평생 겨울 / 계획형 vs 즉흥형 / 집에서 쉬기 vs 밖으로 나가기</div>\n<div class=\"activity\"><b>기본 버전은 리스트 하나만 사용합니다.</b><ol class=\"clean\"><li>빈 리스트 <b>나의선택</b>을 만든다.</li><li>질문 3~4개는 코드에서 차례대로 직접 묻는다.</li><li>매 질문에 대한 대답을 <b>나의선택 리스트에 추가</b>한다.</li><li>리스트를 보이게 해 값이 1개→2개→3개로 쌓이는 것을 확인한다.</li><li>마지막에 항목 수와 특정 번째 선택을 다시 사용한다.</li></ol><p>내 질문 주제</p><textarea class=\"write-area\" rows=\"3\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 기본 기록기</div><p><b>난이도 조정</b> · 필수는 리스트 하나. 질문목록+문제번호를 한꺼번에 요구하지 않습니다.</p><p><b>관찰</b> · 답이 1개→2개→3개로 실제 쌓이는 장면을 반드시 보게 합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 결과 예시</b> · 질문 3개에 A, B, A로 답했다면 <b>나의선택 = [A, B, A]</b>, 항목 수는 3, 두 번째 선택은 B.</p><p><b>관찰 기준</b> · 매 질문의 답을 ‘변수 정하기’가 아니라 <b>리스트에 추가</b>하여 기록이 누적되는지 확인합니다.</p></div>"
    },
    {
      "key": "E",
      "title": "기록을 다시 꺼내고 고치기",
      "subtitle": "항목 수 · 수정 · 삭제를 필요한 상황에 사용",
      "html": "<div class=\"activity\"><b>상황 1</b> · “두 번째 답을 잘못 입력했다.” → 어떤 기능이 필요할까요?<br><input class=\"mini-in wide\" type=\"text\"></div>\n<div class=\"activity\"><b>상황 2</b> · “마지막 선택을 취소하고 싶다.” → 마지막 항목 번호를 숫자로 고정하지 않고 어떻게 찾을까요?<br><textarea class=\"write-area\" rows=\"2\"></textarea></div>\n<div class=\"concept-box\">마지막 항목의 번호는 현재 <b>리스트의 항목 수</b>와 같습니다. 데이터가 늘거나 줄어도 항목 수를 이용하면 현재 상태에 맞춰 처리할 수 있습니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 수정/삭제</div><p><b>핵심</b> · 삭제 후 항목 번호가 달라질 수 있음을 실제로 확인.</p><p><b>발문</b> · “마지막 번호를 4라고 고정하면 질문 수가 달라질 때?”</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 답안</b> · 상황 1: <b>나의선택의 2번째 항목을 새 값으로 바꾸기</b>. 상황 2: 마지막 항목 번호는 <b>나의선택의 항목 수</b>이므로 그 번째 항목을 삭제합니다.</p></div>"
    },
    {
      "key": "F",
      "title": "🚀 더 해보기 · 질문도 리스트로 자동화하기",
      "subtitle": "질문목록 + 문제번호 + 반복은 선택 확장",
      "html": "<p>기본 기록기가 충분히 작동한 학생만 도전합니다.</p><div class=\"activity\"><ul class=\"clean\"><li><b>질문목록</b> 리스트를 하나 더 만든다.</li><li><b>문제번호</b> 변수를 1부터 시작한다.</li><li>질문목록의 현재 문제번호 번째 항목을 보여 준다.</li><li>답을 나의선택에 추가하고 문제번호를 1 늘린다.</li><li>반복 횟수를 고정 숫자가 아니라 질문목록의 <b>항목 수</b>와 연결해 본다.</li></ul></div><div class=\"note\">또 다른 확장 · 추천 목록에서 1~항목 수 사이의 무작위 번호를 고르고 그 번째 항목을 출력해 랜덤 추천기를 만들 수 있습니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 확장</div><p><b>빠른 학생</b> · 질문 리스트 자동화 또는 랜덤 추천 중 하나만 선택.</p><p><b>성취기준</b> · 9정03-05 핵심 · 순서 있는 데이터 저장과 리스트 활용</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 구조</b> · 문제번호=1 → 질문목록의 (문제번호)번째 항목 보여주기 → 답을 나의선택에 추가 → 문제번호에 1 더하기 → <b>질문목록 항목 수만큼</b> 반복.</p><p><b>랜덤 추천 확장</b> · 무작위 번호 범위는 <b>1~추천목록 항목 수</b>.</p></div>"
    }
  ],
  "extension": false,
  "wrapup": "<div class=\"topic-wrapup\"><b>06 핵심 정리</b><div class=\"summary-grid\"><div class=\"summary-item\"><b>리스트</b><br>여러 값을 순서대로 저장</div><div class=\"summary-item\"><b>항목 번호</b><br>몇 번째 값인지 나타냄</div><div class=\"summary-item\"><b>항목 수</b><br>현재 저장된 값의 개수</div><div class=\"summary-item\"><b>추가·수정·삭제</b><br>목록을 관리</div></div><p>변수와 리스트를 어떤 상황에서 각각 쓰면 좋을까요?</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 주제 마무리</div><p><b>성취기준 연결</b> · 9정03-05 핵심 · 순서 있는 데이터 저장과 리스트 활용</p><p><b>마무리 관찰</b> · 학생이 결과만 만들었는지, 핵심 개념을 자기 말로 설명할 수 있는지 확인합니다.</p></div></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 답안</b> · “변수는 현재 값 하나를 저장하고 바꾸는 데 편리하고, 리스트는 여러 값을 <b>순서대로 저장·관리</b>할 때 편리하다.”</p></div>"
});

LESSONS.push({
  "id": "p07",
  "area": "prog",
  "no": "07",
  "title": "함수로 기능 묶기",
  "subtitle": "자주 쓰는 동작을 나만의 블록으로 만들어 보자",
  "meta": {
    "time": "",
    "tool": "엔트리 (playentry.org)",
    "device": "컴퓨터",
    "prereq": "06",
    "concepts": "함수·정의·호출·재사용·모듈화"
  },
  "sections": [
    {
      "key": "A",
      "title": "시작 체크 · 같은 동작을 여러 곳에서 쓴다면?",
      "subtitle": "함수 경험과 코드 중복 인식",
      "html": "<div class=\"hook\"><b>🧠 시작 체크</b><br>정답을 맞히는 시험이 아닙니다. 지금의 나를 가볍게 확인해 보세요.</div><div class=\"activity\"><p><b>같은 동작을 여러 곳에서 쓸 때 매번 블록을 다시 만들어야 할까요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"꼭 그렇지는 않다\">꼭 그렇지는 않다</option><option value=\"항상 다시 만들어야 한다\">항상 다시 만들어야 한다</option><option value=\"잘 모르겠다\">잘 모르겠다</option></select></div><div class=\"activity\"><p><b>엔트리에서 내가 만든 함수 블록을 사용해 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"사용해봤다\">사용해봤다</option><option value=\"본 적 있다\">본 적 있다</option><option value=\"처음이다\">처음이다</option></select></div><div class=\"activity\"><p><b>“함수”라는 말을 들어 본 적이 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"사용해봤다\">사용해봤다</option><option value=\"들어봤다\">들어봤다</option><option value=\"거의 처음이다\">거의 처음이다</option></select></div><div class=\"note\">이 주제 마지막에서 시작 체크를 다시 떠올려 봅니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 시작 체크</div><p><b>목적</b> · 함수 용어 경험보다 “중복 코드를 한 번에 관리하고 싶다”는 필요를 끌어냅니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>진단 문항 안내</b> · 1번은 <b>“꼭 그렇지는 않다”</b>가 알맞습니다. 2~3번은 경험 확인이라 정답이 없습니다.</p></div>"
    },
    {
      "key": "B",
      "title": "왜 함수를 만들까?",
      "subtitle": "중복된 코드에서 필요성 발견",
      "html": "<div class=\"hook\"><b>상황</b> · 이동 → 모양 바꾸기 → 말하기 → 소리 → 원래 모양으로 돌아오기를 스페이스 키, 클릭, 신호를 받았을 때 모두 사용하려고 합니다.</div><p>코드를 세 군데 복사했다가 말하기 문장 하나를 바꾸려면 몇 군데를 수정해야 할까요?</p><input class=\"mini-in wide\" type=\"text\">\n<div class=\"concept-box\"><b>함수</b>는 여러 명령을 하나의 기능으로 묶어 이름을 붙이고 필요할 때 불러 사용할 수 있게 한 것입니다.</div>\n<div class=\"mini-grid\"><div><b>함수 정의</b><br>어떤 동작을 할지 묶어 만드는 것</div><div><b>함수 호출</b><br>만든 함수 블록을 코드에서 사용하는 것</div></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 함수 필요성</div><p><b>핵심</b> · 함수는 어려운 수학 공식이라는 선입견을 먼저 깨세요.</p><p><b>발문</b> · “세 군데 복사한 코드를 한 번에 바꾸는 방법은?”</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 코드를 세 군데 복사했다면 문장을 바꾸기 위해 <b>3군데</b>를 수정해야 합니다. 함수를 한 번 정의하고 세 곳에서 호출했다면 <b>함수 정의 한 곳</b>만 수정하면 됩니다.</p></div>"
    },
    {
      "key": "C",
      "title": "신호·반복·함수는 무엇이 다를까?",
      "subtitle": "비슷해 보이는 개념을 목적 중심으로 구분",
      "html": "<table class=\"tbl\"><tr><th>개념</th><th>주요 목적</th></tr><tr><td><b>신호</b></td><td>다른 오브젝트나 코드에 “지금 시작할 때”를 알림</td></tr><tr><td><b>반복</b></td><td>같은 동작을 여러 번 되풀이</td></tr><tr><td><b>함수</b></td><td>명령 묶음에 이름을 붙여 여러 곳에서 재사용</td></tr></table>\n<div class=\"quiz\" data-answer=\"1\"><div class=\"qtext\">“인사 동작 5개를 하나의 ‘인사하기’ 블록처럼 만들어 클릭과 키 이벤트에서 모두 사용”하려 할 때 중심 개념은?</div><div class=\"opts\"><div class=\"opt\">신호</div><div class=\"opt\">함수</div><div class=\"opt\">리스트</div></div><div class=\"feedback\"></div></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 개념 비교</div><p><b>중요</b> · 신호=타이밍 전달, 반복=되풀이, 함수=이름 붙인 기능 재사용.</p><p><b>오개념</b> · 함수를 호출하면 자동으로 반복된다고 생각하지 않게 합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · <b>② 함수</b>. 여러 명령을 ‘인사하기’라는 하나의 기능으로 묶어 여러 이벤트에서 재사용하려는 상황입니다.</p></div>"
    },
    {
      "key": "D",
      "title": "🧩 직접 만들기 · 나만의 세리머니 함수",
      "subtitle": "매개변수 없이 정의·호출·재사용부터 확실히",
      "html": "<div class=\"activity\"><b>함수 이름 예시 · 세리머니하기</b><ul class=\"clean\"><li>움직임 / 생김새 / 말하기·소리 중 서로 다른 종류를 3가지 이상 넣는다.</li><li>함수 만들기 화면에서 동작을 정의한다.</li><li>스페이스 키 이벤트에서 함수 블록을 호출한다.</li><li>함수 호출을 두 번 이어 붙여 결과를 확인한다.</li></ul><p>내 함수 이름: <input class=\"mini-in wide\" type=\"text\"></p><p>함수 안에 넣은 기능 3가지</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 세리머니 함수</div><p><b>필수</b> · 매개변수 없는 함수로 정의→호출→재사용을 먼저 완성.</p><p><b>트러블</b> · 함수 정의는 별도의 함수 만들기 화면에서 하고, 완성된 함수 블록을 조립소에서 호출합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · 함수 이름 “세리머니하기”. 함수 안 기능: ① 위로 이동했다 돌아오기 ② 모양 바꾸기 ③ “성공!” 말하기 또는 소리 재생.</p><p><b>관찰 기준</b> · 함수 <b>정의</b>가 따로 있고 이벤트에서는 그 함수 블록을 <b>호출</b>하는지, 호출을 두 번 했을 때 동작이 두 번 실행되는지 확인합니다.</p></div>"
    },
    {
      "key": "E",
      "title": "한 번 정의하고 여러 곳에서 호출하기",
      "subtitle": "재사용과 수정의 편리함 경험",
      "html": "<div class=\"activity\"><p>같은 함수를 <b>스페이스 키</b>와 <b>오브젝트 클릭</b> 두 이벤트에서 호출해 보세요.</p><p>두 이벤트의 세리머니 동작은 각각 새로 만든 것인가요, 같은 함수를 부른 것인가요?</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>\n<div class=\"activity\"><b>한 곳만 수정</b><p>함수 정의 안의 말하기 문장 또는 동작 하나를 바꾼 뒤 두 호출을 모두 실행합니다. 무엇이 달라졌나요?</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>\n<div class=\"concept-box\"><b>모듈화</b> · 큰 프로그램을 인사하기, 춤추기, 퇴장하기처럼 기능별로 나누어 만들고 관리하는 방식입니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 재사용/모듈화</div><p><b>발문</b> · “말 한 줄을 바꾸면 호출한 두 곳 모두 바뀌었나?”</p><p><b>모듈화</b> · 기능별 나누기는 프로그램을 찾고 고치기 쉽게 하는 관점으로 설명.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 답안</b> · 두 이벤트의 동작을 새로 만든 것이 아니라 <b>같은 함수를 각각 호출</b>한 것입니다. 함수 정의 안의 문장이나 동작을 한 번 바꾸면 스페이스 키 호출과 클릭 호출 <b>모두 바뀐 동작</b>을 실행합니다.</p></div>"
    },
    {
      "key": "F",
      "title": "🚀 더 해보기 · 값에 따라 달라지는 함수",
      "subtitle": "매개변수는 선택 확장",
      "html": "<p>함수의 기본 개념을 충분히 이해한 학생만 도전합니다.</p><div class=\"code\">점프하기(높이)\n→ 점프하기(30)\n→ 점프하기(70)\n→ 점프하기(120)</div><div class=\"concept-box\"><b>매개변수</b>는 함수를 호출할 때 함수 안으로 전달하는 값입니다. 같은 기능을 서로 다른 값으로 실행할 때 유용합니다.</div><p>매개변수 없이 만든 함수와 무엇이 달라지는지 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\"></textarea>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 매개변수 확장</div><p><b>선택</b> · 기본 함수가 확실한 학생만. 반환값은 이번 학생 핵심에서 다루지 않습니다.</p><p><b>성취기준</b> · 9정03-07 핵심 · 함수 정의/호출과 기능별 모듈화</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 답안</b> · “매개변수 없는 함수는 정의된 동작을 같은 방식으로 실행하지만, 매개변수가 있는 함수는 호출할 때 받은 값에 따라 높이·거리 같은 동작을 다르게 실행할 수 있다.”</p><p><b>주의</b> · 매개변수는 선택 확장이므로 용어 설명이 불완전해도 기본 함수 개념을 이해했다면 필수 성취로 보지 않습니다.</p></div>"
    }
  ],
  "extension": false,
  "wrapup": "<div class=\"topic-wrapup\"><b>07 핵심 정리</b><div class=\"summary-grid\"><div class=\"summary-item\"><b>함수</b><br>명령 묶음에 이름 붙이기</div><div class=\"summary-item\"><b>정의</b><br>함수의 동작 만들기</div><div class=\"summary-item\"><b>호출</b><br>만든 함수 사용하기</div><div class=\"summary-item\"><b>재사용·모듈화</b><br>여러 곳에서 쓰고 기능별 관리</div></div><p>함수를 쓰면 좋은 점을 내 말로 한 가지 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 주제 마무리</div><p><b>성취기준 연결</b> · 9정03-07 핵심 · 함수 정의/호출과 기능별 모듈화</p><p><b>마무리 관찰</b> · 학생이 결과만 만들었는지, 핵심 개념을 자기 말로 설명할 수 있는지 확인합니다.</p></div></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 답안</b> · “같은 동작을 여러 번 복사하지 않고 함수로 한 번 정의해 여러 곳에서 재사용할 수 있고, 수정도 한 곳에서 할 수 있다.”</p></div>"
});

LESSONS.push({
  "id": "p08",
  "area": "prog",
  "no": "08",
  "title": "테스트하고 오류 고치기",
  "subtitle": "이상한 결과의 원인을 찾아 프로그램을 정상으로 돌려놓자",
  "meta": {
    "time": "",
    "tool": "엔트리 (playentry.org)",
    "device": "컴퓨터",
    "prereq": "07",
    "concepts": "테스트·경계값·디버깅·재테스트·개선"
  },
  "sections": [
    {
      "key": "A",
      "title": "시작 체크 · 프로그램이 이상할 때 나는?",
      "subtitle": "디버깅 습관 돌아보기",
      "html": "<div class=\"hook\"><b>🧠 시작 체크</b><br>정답을 맞히는 시험이 아닙니다. 지금의 나를 가볍게 확인해 보세요.</div><div class=\"activity\"><p><b>프로그램이 한 번 정상 실행되면 테스트는 끝일까요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"여러 상황을 더 확인해야 한다\">여러 상황을 더 확인해야 한다</option><option value=\"끝이다\">끝이다</option><option value=\"잘 모르겠다\">잘 모르겠다</option></select></div><div class=\"activity\"><p><b>버그가 보이면 여러 블록을 한꺼번에 바꾸는 편인가요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"그렇다\">그렇다</option><option value=\"하나씩 확인하려 한다\">하나씩 확인하려 한다</option><option value=\"상황마다 다르다\">상황마다 다르다</option></select></div><div class=\"activity\"><p><b>“예상 결과”와 “실제 결과”의 차이를 말로 설명할 수 있나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"할 수 있다\">할 수 있다</option><option value=\"조금 어렵다\">조금 어렵다</option><option value=\"아직 어렵다\">아직 어렵다</option></select></div><div class=\"note\">이 주제 마지막에서 시작 체크를 다시 떠올려 봅니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 시작 체크</div><p><b>목적</b> · “아무거나 바꾼다”는 습관을 드러내도 평가하지 않습니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>진단 문항 안내</b> · 1번은 <b>“여러 상황을 더 확인해야 한다”</b>가 바람직합니다. 2~3번은 습관·자기평가 문항으로 정답이 없습니다.</p></div>"
    },
    {
      "key": "B",
      "title": "버그 수사에는 순서가 있다",
      "subtitle": "예상 → 실행 → 비교 → 원인 좁히기 → 수정 → 재테스트",
      "html": "<div class=\"concept-box\"><b>테스트</b>는 프로그램이 의도한 대로 작동하는지 여러 상황에서 확인하는 과정이고, <b>디버깅</b>은 오류의 원인을 찾아 수정하는 과정입니다.</div>\n<div class=\"flow-strip\"><span>① 예상</span><b>→</b><span>② 실행</span><b>→</b><span>③ 비교</span><b>→</b><span>④ 원인 좁히기</span><b>→</b><span>⑤ 수정·재테스트</span></div>\n<div class=\"note\"><b>원칙</b> · 한 번에 여러 곳을 마구 바꾸지 말고, 문제와 관련된 부분부터 좁혀 한 가지씩 바꾼 뒤 다시 실행합니다.</div>\n<div class=\"activity\"><b>관찰 도구</b> · 변수 값을 화면에 보이게 하거나, 잠깐 “말하기” 블록을 넣어 중간 값이 어디서 달라지는지 확인할 수 있습니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 디버깅 절차</div><p><b>핵심 발문</b> · “무엇이 틀렸는지 말하기 전에 원래 어떻게 되어야 하지?”</p><p><b>지도</b> · 한 번에 하나만 바꾸고 재테스트하는 습관을 반복합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>핵심 답</b> · 좋은 디버깅 흐름은 <b>예상 → 실행 → 예상과 실제 비교 → 원인 좁히기 → 한 가지 수정 → 재테스트</b>입니다.</p></div>"
    },
    {
      "key": "C",
      "title": "테스트값을 골라야 숨은 버그가 보인다",
      "subtitle": "일반값 · 경계값 · 여러 번 실행",
      "html": "<p>규칙이 “140 이상 가능”이라면 139, 140, 141처럼 기준 바로 근처를 시험해 보는 것이 중요합니다.</p>\n<div class=\"concept-box\"><b>경계값</b>은 조건이 바뀌는 기준과 그 주변의 값입니다. 무작위가 들어간 프로그램은 한 번 정상이라고 끝내지 않고 여러 번 실행해야 합니다.</div>\n<div class=\"quiz\" data-answer=\"1\"><div class=\"qtext\">“15 이상” 조건을 확인할 때 가장 먼저 묶어서 시험하기 좋은 값은?</div><div class=\"opts\"><div class=\"opt\">1, 2, 3</div><div class=\"opt\">14, 15, 16</div><div class=\"opt\">20 하나만</div></div><div class=\"feedback\"></div></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 테스트값</div><p><b>발문</b> · “항상 실패하나, 특정 값에서만 실패하나?”</p><p><b>확장</b> · 일반값/경계값/이상값 용어는 필요 수준에서만 사용.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · <b>② 14, 15, 16</b>. 기준값 15와 바로 아래·위 값을 함께 시험하면 경계 오류를 찾기 쉽습니다.</p></div>"
    },
    {
      "key": "D",
      "title": "🕵️ 사건 1 · 사라진 캐릭터",
      "subtitle": "순서 오류를 예상과 실제 결과로 찾기",
      "html": "<div class=\"code\">모양 보이기\n모양 숨기기\n1초 기다리기</div><p>의도는 “등장 → 1초 보임 → 사라짐”입니다.</p><table class=\"tbl\"><tr><th>예상 결과</th><th>실제 결과</th><th>의심 부분</th><th>수정</th></tr><tr><td><textarea class=\"write-area\" rows=\"2\"></textarea></td><td><textarea class=\"write-area\" rows=\"2\"></textarea></td><td><textarea class=\"write-area\" rows=\"2\"></textarea></td><td><textarea class=\"write-area\" rows=\"2\"></textarea></td></tr></table>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 사건 1</div><p><b>정답</b> · 기다리기를 숨기기 전으로 이동.</p><p><b>연결</b> · 01 순차 구조 복습.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 수사 기록</b> · 예상: “보이기 → 1초 보임 → 숨기기”. 실제: “보이자마자 바로 숨겨져 거의 보이지 않음”. 의심: <b>숨기기와 기다리기 순서</b>. 수정: <b>보이기 → 1초 기다리기 → 숨기기</b>.</p></div>"
    },
    {
      "key": "E",
      "title": "🕵️ 사건 2 · 140cm의 억울한 탈락",
      "subtitle": "경계값으로 비교 기호 오류 찾기",
      "html": "<div class=\"code\">규칙: 키 140cm 이상이면 탑승 가능\n코드: 만일 키 &gt; 140 이라면 “탑승 가능”</div><table class=\"tbl\"><tr><th>입력</th><th>예상</th><th>실제</th></tr><tr><td>139</td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td></tr><tr><td>140</td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td></tr><tr><td>141</td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td></tr></table><p>버그의 원인과 수정 방법</p><textarea class=\"write-area\" rows=\"2\"></textarea>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 사건 2</div><p><b>정답</b> · 140이 기준인데 >를 사용; ≥로 수정.</p><p><b>연결</b> · 03 비교와 경계값.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 예상: 139 불가 / <b>140 가능</b> / 141 가능. 실제 코드(&gt;140): 139 불가 / <b>140 불가</b> / 141 가능. 원인: ‘이상’을 ‘초과’로 구현함. 수정: <b>140도 포함하도록 크거나 같다 조건</b>을 사용.</p></div>"
    },
    {
      "key": "F",
      "title": "🕵️ 사건 3 · 가끔 비어 있는 추천 결과",
      "subtitle": "리스트 범위와 반복 테스트",
      "html": "<div class=\"code\">추천목록 = [영화, 산책, 음악, 게임]\n번호 = 무작위 수 0 ~ 4\n추천목록의 (번호)번째 항목 말하기</div><p>한 번은 정상처럼 보일 수 있지만 여러 번 실행하면 문제가 생깁니다.</p><div class=\"activity\"><p>왜 어떤 실행에서는 문제가 생길까요?</p><textarea class=\"write-area\" rows=\"2\"></textarea><p>어떤 범위로 바꾸면 좋을까요?</p><input class=\"mini-in wide\" type=\"text\"></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 사건 3</div><p><b>정답</b> · 리스트 항목은 1번째부터이므로 0이 나오면 유효한 항목을 가져오지 못함. 1~항목 수 사용.</p><p><b>연결</b> · 04 무작위 + 06 리스트.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>정답</b> · 엔트리 리스트 항목은 <b>1번째부터</b> 시작하므로 무작위로 0이 나오면 유효한 항목을 가리키지 못합니다. 범위를 <b>1~4</b>, 더 일반적으로는 <b>1~추천목록 항목 수</b>로 수정합니다.</p></div>"
    },
    {
      "key": "G",
      "title": "🔧 버그 수사대 · 친구에게 한 개만 심기",
      "subtitle": "고치는 사람도 디버깅 절차를 지키기",
      "html": "<div class=\"activity\"><b>규칙</b><ol class=\"clean\"><li>정상 작동하는 짧은 프로그램에서 <b>딱 한 부분</b>만 바꿉니다.</li><li>값, 비교 기호, 블록 순서, 신호 이름, 반복 횟수 등 하나를 고릅니다.</li><li>친구는 먼저 예상 결과를 적고 실행한 뒤 원인을 좁힙니다.</li><li>수정한 뒤 반드시 다시 실행합니다.</li></ol><p>내가 심은 버그 종류(정답 자체는 친구에게 말하지 않기)</p><input class=\"mini-in wide\" type=\"text\"><p>친구가 사용한 좋은 디버깅 방법</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>\n<div class=\"note\">정상 작동해도 사용자 안내가 부족하거나 예상하지 않은 입력에 약하다면 더 개선할 수 있습니다. “버그 없음”과 “좋은 프로그램”은 완전히 같은 뜻은 아닙니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 친구 버그</div><p><b>안전 장치</b> · 딱 한 군데만 수정. 작품 전체를 망가뜨리지 않게 합니다.</p><p><b>성취기준</b> · 9정03-07, 9정03-08 · 테스트와 디버깅을 체계적인 문제 해결 과정으로 경험</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · 심은 버그: 비교 기호 하나 변경. 친구의 좋은 방법: “원래 결과를 먼저 적고 기준값 주변을 입력해 어느 경우에 틀리는지 좁힌 뒤 비교 기호만 수정하고 다시 실행했다.”</p><p><b>관찰 기준</b> · 여러 블록을 한꺼번에 바꾸지 않고 원인을 좁혀 한 가지씩 수정·재테스트하면 좋은 디버깅 과정으로 인정합니다.</p></div>"
    }
  ],
  "extension": false,
  "wrapup": "<div class=\"topic-wrapup\"><b>08 핵심 정리</b><div class=\"summary-grid\"><div class=\"summary-item\"><b>테스트</b><br>의도대로 작동하는지 확인</div><div class=\"summary-item\"><b>경계값</b><br>기준 주변을 점검</div><div class=\"summary-item\"><b>디버깅</b><br>원인을 좁혀 수정</div><div class=\"summary-item\"><b>재테스트</b><br>고친 뒤 다시 확인</div></div><p>앞으로 버그를 만났을 때 가장 먼저 할 일은?</p><textarea class=\"write-area\" rows=\"2\"></textarea><div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 주제 마무리</div><p><b>성취기준 연결</b> · 9정03-07, 9정03-08 · 테스트와 디버깅을 체계적인 문제 해결 과정으로 경험</p><p><b>마무리 관찰</b> · 학생이 결과만 만들었는지, 핵심 개념을 자기 말로 설명할 수 있는지 확인합니다.</p></div></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>모범 답안</b> · “먼저 <b>원래 어떤 결과가 나와야 하는지(예상 결과)</b>를 분명히 하고 실제 결과와 비교한다.”</p></div>"
});

LESSONS.push({
  "id": "p09",
  "area": "prog",
  "no": "09",
  "title": "내가 만드는 작은 프로그램",
  "subtitle": "배운 기능을 골라 내 아이디어를 프로그램으로 완성해 보자",
  "meta": {
    "time": "",
    "tool": "엔트리 (playentry.org)",
    "device": "컴퓨터",
    "prereq": "01~08",
    "concepts": "설계·구현·테스트·개선·협업"
  },
  "sections": [
    {
      "key": "A",
      "title": "시작 체크 · 이제 내가 정해서 만들 수 있을까?",
      "subtitle": "제작 자신감과 강점 확인",
      "html": "<div class=\"hook\"><b>🧠 시작 체크</b><br>정답을 맞히는 시험이 아닙니다. 지금의 나를 가볍게 확인해 보세요.</div><div class=\"activity\"><p><b>자유롭게 프로그램 하나를 만들라고 하면 지금 나는?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"바로 시작할 수 있다\">바로 시작할 수 있다</option><option value=\"조금 안내가 있으면 가능하다\">조금 안내가 있으면 가능하다</option><option value=\"어디서 시작할지 막막하다\">어디서 시작할지 막막하다</option></select></div><div class=\"activity\"><p><b>가장 자신 있는 기능은?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"변수\">변수</option><option value=\"선택\">선택</option><option value=\"반복·무작위\">반복·무작위</option><option value=\"이벤트·신호·장면\">이벤트·신호·장면</option><option value=\"리스트\">리스트</option><option value=\"함수\">함수</option><option value=\"디버깅\">디버깅</option></select></div><div class=\"activity\"><p><b>혼자 만들기와 친구와 함께 만들기 중 어떤 방식이 더 끌리나요?</b></p><select class=\"mini-in wide\"><option value=\"\">선택</option><option value=\"혼자\">혼자</option><option value=\"2인 협업\">2인 협업</option><option value=\"아직 모르겠다\">아직 모르겠다</option></select></div><div class=\"note\">이 주제 마지막에서 시작 체크를 다시 떠올려 봅니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 시작 체크</div><p><b>목적</b> · 제작 자신감 변화를 수업 끝에 다시 보게 합니다. 점수화하지 않습니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>진단 문항 안내</b> · 세 문항 모두 자기평가·선호 확인으로 <b>정답이 없습니다</b>. 마지막에 학생 스스로 변화 여부를 비교하도록 합니다.</p></div>"
    },
    {
      "key": "B",
      "title": "무엇을 만들지 고르고 기능부터 적기",
      "subtitle": "블록 이름보다 프로그램이 해야 할 일을 먼저 생각",
      "html": "<div class=\"mini-grid\"><div>🎧 <b>오늘 뭐 하지? 추천기</b><br>입력에 따라 추천</div><div>🎬 <b>선택형 스토리</b><br>선택에 따라 장면 변화</div><div>📋 <b>나만의 기록 도우미</b><br>활동이나 선택 기록</div><div>🎮 <b>리액션 챌린지</b><br>키·클릭에 따라 반응</div><div>✨ <b>자유 주제</b><br>비슷한 난이도의 내 아이디어</div></div>\n<div class=\"activity design-card\"><p>프로그램 이름</p><input class=\"mini-in wide\" type=\"text\"><p>이 프로그램은 무엇을 하나요?</p><textarea class=\"write-area\" rows=\"2\"></textarea><p>꼭 작동해야 하는 기능 3개</p><textarea class=\"write-area\" rows=\"4\" placeholder=\"1.\n2.\n3.\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 주제/기능</div><p><b>발문</b> · “무슨 블록 쓸래?”보다 “프로그램이 먼저 무엇을 해야 해?”</p><p><b>막힘 지원</b> · 완전 자유 주제에서 멈추는 학생은 4개 선택 주제로 안내합니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · 프로그램 이름: “오늘의 쉬는 시간 추천기”. 하는 일: “사용자가 실내/실외, 혼자/친구와 함께를 고르면 할 일을 추천한다.” 필수 기능: ① 선택 입력받기 ② 입력에 따라 추천 종류 결정 ③ 결과 화면에 보여주기.</p><p><b>관찰 기준</b> · 블록 이름이 아니라 <b>프로그램이 해야 할 기능</b>을 3개로 설명했는지 봅니다.</p></div>"
    },
    {
      "key": "C",
      "title": "내 프로그램에 필요한 도구 고르기",
      "subtitle": "배운 기능을 모두 넣지 말고 필요한 것을 선택",
      "html": "<div class=\"concept-box\">변수 · 비교/논리 · 선택 · 반복 · 무작위 · 이벤트 · 신호 · 장면 · 리스트 · 함수 중 <b>필요한 기능을 3가지 이상</b> 골라 사용합니다. 필요하지 않은 기능을 억지로 넣는 것이 목표는 아닙니다.</div>\n<div class=\"activity\"><p>내가 사용할 기능</p><input class=\"mini-in wide\" type=\"text\" placeholder=\"예: 변수 / 선택 / 이벤트\"><p>그중 하나가 필요한 이유</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>\n<div class=\"note\"><b>필수 조건</b> · 화면 꾸미기만으로 끝나지 않도록 <b>사용자의 입력이나 데이터에 따라 프로그램의 결과가 달라지는 기능</b>을 1개 이상 넣으세요.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 도구 선택</div><p><b>핵심</b> · 배운 기능 전부 넣기가 목표가 아닙니다. 문제에 필요한 기능 선택을 평가합니다.</p><p><b>필수 조건</b> · 입력/데이터에 따라 결과가 달라지는 기능 1개 이상.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · 사용할 기능: 변수 / 선택 / 무작위. 이유: “사용자의 답을 저장하고, 답에 따라 추천 종류를 나눈 뒤 후보 중 하나를 무작위로 고르기 위해.”</p><p><b>인정 범위</b> · 필요한 기능을 3가지 이상 골랐고, 적어도 하나는 입력·데이터에 따라 결과가 달라지도록 사용하면 됩니다.</p></div>"
    },
    {
      "key": "D",
      "title": "🧩 작은 기능부터 하나씩 구현하기",
      "subtitle": "전체를 한 번에 만들지 않고 작동 구간을 확인",
      "html": "<div class=\"flow-strip\"><span>핵심 기능 1개</span><b>→</b><span>실행 확인</span><b>→</b><span>기능 추가</span><b>→</b><span>다시 실행</span><b>→</b><span>완성</span></div>\n<div class=\"activity\"><p>지금 정상 작동하는 기능</p><textarea class=\"write-area\" rows=\"2\"></textarea><p>다음에 추가할 기능</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>\n<div class=\"note\">기능을 많이 넣는 것이 목표가 아닙니다. <b>계획한 기능이 제대로 작동하도록 만드는 것</b>이 더 중요합니다.</div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 단계 구현</div><p><b>발문</b> · “전체가 안 돼?”가 아니라 “어디까지는 정상적으로 돼?”</p><p><b>관찰</b> · 작동 구간을 확인하며 기능을 추가하는지 봅니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · 지금 정상 작동: “사용자의 첫 질문 답을 변수에 저장”. 다음 기능: “저장된 값에 따라 서로 다른 추천 메시지 출력”.</p><p><b>관찰 기준</b> · 전체를 한꺼번에 만들기보다 작은 기능을 실행 확인하며 단계적으로 추가하는지 봅니다.</p></div>"
    },
    {
      "key": "E",
      "title": "🧪 내 작품 테스트 기록",
      "subtitle": "08에서 배운 디버깅을 내 프로그램에 적용",
      "html": "<table class=\"tbl\"><tr><th>테스트</th><th>상황·입력</th><th>예상 결과</th><th>실제 결과</th><th>수정?</th></tr><tr><td>1</td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td></tr><tr><td>2</td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td></tr><tr><td>3</td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td><td><input class=\"mini-in\"></td></tr></table><p>발견한 문제</p><textarea class=\"write-area\" rows=\"2\"></textarea><p>수정한 내용과 재테스트 결과</p><textarea class=\"write-area\" rows=\"2\"></textarea>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 자기 테스트</div><p><b>과정 평가</b> · 예상→실제→수정→재테스트 기록이 핵심. 작품 화려함을 비교하지 않습니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>예시 테스트 기록</b> · ① 입력 ‘실내’ → 실내 활동 추천 예상/실제 일치, 수정 X. ② 입력 ‘실외’ → 실외 추천 예상/실제 일치, 수정 X. ③ 예상 밖 입력 → 안내가 없음, 수정 O → “정해진 선택을 입력해 주세요” 안내 추가 후 재테스트.</p><p><b>인정 범위</b> · 세 테스트가 서로 다른 상황을 확인하고, 발견한 문제는 수정 후 다시 확인하면 됩니다.</p></div>"
    },
    {
      "key": "F",
      "title": "👥 친구 사용자 테스트 · 선택적 협업",
      "subtitle": "설명 없이 사용해 보고 피드백으로 개선",
      "html": "<div class=\"activity\"><b>친구가 처음 써보기</b><p>👍 바로 이해되고 좋았던 점</p><textarea class=\"write-area\" rows=\"2\"></textarea><p>💡 조금 헷갈리거나 바꾸면 좋을 점</p><textarea class=\"write-area\" rows=\"2\"></textarea><p>피드백을 보고 바꾼 것 또는 바꾸지 않은 이유</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>\n<div class=\"activity\"><b>2인 제작을 선택했다면</b><p>내 역할 / 친구 역할</p><textarea class=\"write-area\" rows=\"2\"></textarea><p>함께 결정하거나 서로 코드를 확인한 부분</p><textarea class=\"write-area\" rows=\"2\"></textarea></div>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 친구/협업</div><p><b>협업</b> · 개인 제작도 친구 사용자 테스트는 실시. 2인 제작은 역할 분담과 상호 확인을 기록합니다.</p><p><b>피드백</b> · 친구 의견을 무조건 수용하지 않고 판단해 선택하게 합니다.</p><p><b>성취기준</b> · 9정03-08, 9정03-09 · 프로그래밍 문제 해결과 협력적 소프트웨어 개발 경험</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · 좋은 점: “무엇을 눌러야 할지 바로 알 수 있었다.” 개선점: “결과가 너무 빨리 사라져 읽기 어려웠다.” 반영: “결과를 2초 동안 보여 주도록 수정.”</p><p><b>2인 협업 예시</b> · 내 역할: 입력·조건 / 친구 역할: 화면·장면 / 함께 결정: 테스트 항목과 최종 메시지.</p><p><b>관찰 기준</b> · 피드백을 무조건 수용할 필요는 없으며, 수용/미수용 이유를 설명하면 됩니다.</p></div>"
    },
    {
      "key": "G",
      "title": "🚀 내 것 한 가지 더하기",
      "subtitle": "기본이 작동한 뒤 선택 확장",
      "html": "<p>기본 기능이 모두 작동한 뒤 하나만 골라 더해 보세요.</p><div class=\"mini-grid\"><div>함수로 반복 동작 정리</div><div>장면 하나 더 추가</div><div>리스트 데이터 다시 활용</div><div>무작위 요소 추가</div><div>예상 밖 입력 처리</div><div>사용자 안내 개선</div></div><p>추가한 기능과 이유</p><textarea class=\"write-area\" rows=\"2\"></textarea>",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 확장</div><p><b>빠른 학생</b> · 기본 기능이 모두 작동한 뒤 하나만 확장. 블록 수 경쟁을 만들지 않습니다.</p></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>학생 응답 예시</b> · “예상 밖 입력 처리 기능을 추가했다. 사용자가 다른 글자를 입력해도 프로그램이 멈추지 않고 다시 선택 방법을 안내하게 하려고.”</p><p><b>인정 범위</b> · 기본 기능이 작동한 뒤 추가했고, 추가 이유와 효과가 설명되면 됩니다.</p></div>"
    }
  ],
  "extension": false,
  "wrapup": "<div class=\"topic-wrapup\"><b>09 작품 카드</b><div class=\"activity\"><p><b>프로그램 이름</b></p><input class=\"mini-in wide\" type=\"text\"><p><b>하는 일</b></p><textarea class=\"write-area\" rows=\"2\"></textarea><p><b>사용한 프로그래밍 기능</b></p><input class=\"mini-in wide\" type=\"text\"><p><b>만들면서 가장 많이 고친 부분</b></p><textarea class=\"write-area\" rows=\"2\"></textarea><p><b>가장 마음에 드는 기능</b></p><textarea class=\"write-area\" rows=\"2\"></textarea></div><div class=\"hook\"><b>시작 체크 다시 보기</b><br>지금 다시 프로그램 하나를 만들라고 하면? <select class=\"mini-in wide\"><option value=\"\">선택</option><option>혼자 시작할 수 있다</option><option>약간의 도움으로 가능하다</option><option>연습이 더 필요하다</option></select></div><div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 주제 마무리</div><p><b>성취기준 연결</b> · 9정03-08, 9정03-09 · 프로그래밍 문제 해결과 협력적 소프트웨어 개발 경험</p><p><b>마무리 관찰</b> · 학생이 결과만 만들었는지, 핵심 개념을 자기 말로 설명할 수 있는지 확인합니다.</p></div></div><div class=\"teacher-answer\"><div class=\"teacher-answer-title\">✅ 답안 · 예시 · 인정 범위</div><p><b>작품 카드 예시</b> · 이름: “오늘의 쉬는 시간 추천기” / 하는 일: 사용자의 선택에 맞는 활동 추천 / 사용 기능: 변수·선택·무작위·입출력 / 가장 많이 고친 부분: 조건 순서 / 마음에 드는 기능: 예상 밖 입력 안내.</p><p><b>최종 자기평가</b> · 정답 없음. 시작 체크보다 자신감이나 설명 가능성이 어떻게 변했는지 확인합니다.</p></div>"
});

/* ================= 피지컬 컴퓨팅 · 마이크로비트 (개편) ================= */
LESSONS.push({
  "id": "h01",
  "area": "phys",
  "no": "01",
  "title": "피지컬 컴퓨팅 이해하기",
  "subtitle": "현실과 상호작용하는 시스템을 구성·작동·가치의 관점에서 살펴봅니다.",
  "meta": {
    "tool": "워크북",
    "device": "기기 필요 없음",
    "prereq": "없음",
    "concepts": "피지컬컴퓨팅·센서·IPO·필요성·가치"
  },
  "sections": [
    {
      "key": "A",
      "title": "컴퓨터가 현실 세계와 만난다면?",
      "subtitle": "피지컬 컴퓨팅의 의미",
      "html": "\n<div class=\"hook\"><b>상황 보기</b><br>박물관 전시물 앞에 사람이 가까이 다가가자, 버튼을 누르지 않았는데 설명 음성이 시작되었습니다.</div>\n<p><b>이 장치가 작동하려면 현실 세계에서 어떤 변화를 알아내야 할까요?</b></p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea>\n<div class=\"concept-box\"><b>피지컬 컴퓨팅</b>은 컴퓨팅 시스템이 센서 등을 이용해 현실 세계의 정보를 받아들이고, 프로그램으로 처리한 뒤 빛·소리·움직임 등으로 다시 현실 세계에 반응하도록 만드는 컴퓨팅입니다.</div>\n<div class=\"flow-strip\"><span>현실 세계</span><b>→</b><span>정보 감지</span><b>→</b><span>프로그램의 처리</span><b>→</b><span>현실 세계에 반응</span></div>\n<p><b>비교해서 판단하기</b></p>\n<p>① 계산기 앱에 25×4를 입력해 답을 확인했다.<br>② 사람이 전시물 가까이에 오자 장치가 이를 감지하고 설명을 재생했다.</p>\n<div class=\"quiz\" data-answer=\"2\"><div class=\"qtext\">두 번째 사례가 피지컬 컴퓨팅의 특징을 더 잘 보여 주는 이유는?</div><div class=\"opts\"><div class=\"opt\">전기를 사용하기 때문에</div><div class=\"opt\">컴퓨터 프로그램을 사용하기 때문에</div><div class=\"opt\">현실 세계의 변화를 받아들이고 다시 현실에 반응하기 때문에</div><div class=\"opt\">소리를 사용할 수 있기 때문에</div></div><div class=\"feedback\"></div></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예시 답안 · 수업 포인트</div><p><b>예시 답안</b> · 사람이 가까이 왔는지, 사람과 장치 사이의 거리 등이 달라졌는지 알아내야 합니다.</p><p><b>인정 범위</b> · 사람의 접근, 가까워짐, 거리처럼 현실의 변화가 드러나면 인정합니다.</p><p><b>확인 문제</b> · ③</p><p><b>수업 발문</b> · “프로그램이 들어 있으면 모두 피지컬 컴퓨팅일까?” → 현실 세계와 정보를 주고받는 상호작용에 초점을 맞춥니다.</p></div>"
    },
    {
      "key": "B",
      "title": "누가 감지하고, 누가 처리하고, 누가 반응할까?",
      "subtitle": "센서·처리 장치·출력 장치",
      "html": "\n<p>피지컬 컴퓨팅 시스템에서는 여러 구성요소가 서로 다른 역할을 맡습니다.</p>\n<table class=\"tbl\"><tr><th>구성요소</th><th>하는 일</th></tr><tr><td><b>센서</b></td><td>현실 세계의 상태나 변화를 감지해 정보로 전달</td></tr><tr><td><b>처리 장치(마이크로컨트롤러)</b></td><td>프로그램에 따라 정보를 계산·비교·판단하고 출력을 제어</td></tr><tr><td><b>출력 장치(액추에이터·구동기)</b></td><td>처리 결과를 빛·소리·움직임 등의 실제 반응으로 나타냄</td></tr></table>\n<div class=\"note\"><b>구분하기</b> · 센서는 정보를 감지하지만 “이제 무엇을 할지” 스스로 결정하는 것은 아닙니다. 판단 규칙은 프로그램에 들어 있습니다.</div>\n<div class=\"activity\"><b>역할 분류</b><p>식물 상태를 살펴보는 측정 장치에 ① 흙의 상태를 감지하는 센서, ② 프로그램을 실행하는 작은 컴퓨터, ③ 상태를 나타내는 LED가 있습니다.</p><p>감지: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　처리: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　출력: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n<div class=\"activity\"><b>오류 탐정</b><p>“센서가 값을 측정한 뒤 그 값이 적절한지 <u>센서가 판단</u>하고, 컴퓨터가 결과를 LED에 보여 준다.”</p><p>어색한 부분을 고쳐 설명해 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 오개념</div><p><b>역할 분류</b> · 감지 ① / 처리 ② / 출력 ③</p><p><b>오류 탐정 예시</b> · 값이 조건에 맞는지 판단하는 것은 센서가 아니라 프로그램을 실행하는 처리 장치의 역할입니다.</p><p><b>오개념 대응</b> · 학생이 “센서가 알아서 작동시킨다”고 하면 “센서가 30이라는 값을 알려 줬다면 30을 보고 무엇을 할지는 누가 정했을까?”라고 묻습니다.</p></div>"
    },
    {
      "key": "C",
      "title": "정보는 어떤 순서로 움직일까?",
      "subtitle": "입력·처리·출력의 정보 흐름",
      "html": "\n<div class=\"concept-box\"><b>입력 → 처리 → 출력</b><br><b>입력</b>은 시스템으로 들어오는 정보, <b>처리</b>는 그 정보를 이용해 계산·비교·판단하는 과정, <b>출력</b>은 처리 결과를 밖으로 나타내는 과정입니다.</div>\n<div class=\"note\"><b>중요</b> · “거리 센서”는 처리 과정이 아닙니다. “측정한 거리가 기준보다 가까운지 비교한다”처럼 <b>정보로 무엇을 하는지</b>가 처리입니다.</div>\n<div class=\"activity\"><b>엉킨 설명 바로잡기</b><p>전시물과 사람 사이의 거리를 측정하고 너무 가까운 경우 소리를 내는 장치입니다.</p><p>입력</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"어떤 정보가 들어오나요?\"></textarea><p>처리</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"그 정보로 무엇을 판단하나요?\"></textarea><p>출력</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"어떤 결과가 나타나나요?\"></textarea></div>\n<div class=\"quiz\" data-answer=\"1\"><div class=\"qtext\">다음 중 처리에 해당하는 것은?</div><div class=\"opts\"><div class=\"opt\">측정한 거리값이 들어온다.</div><div class=\"opt\">거리값이 기준보다 작은지 비교한다.</div><div class=\"opt\">스피커에서 소리가 난다.</div><div class=\"opt\">버튼이 눌렸다는 정보가 들어온다.</div></div><div class=\"feedback\"></div></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예시 답안 · 인정 범위</div><p><b>입력</b> · 사람과 전시물 사이의 거리 정보<br><b>처리</b> · 측정한 거리가 정해 둔 기준보다 가까운지 판단<br><b>출력</b> · 경고음 또는 안내음 출력</p><p><b>확인 문제</b> · ②</p><p><b>인정 범위</b> · 학생이 입력에 ‘거리 센서’, 출력에 ‘스피커’처럼 구성요소 중심으로 적더라도 의미를 이해하고 있으면 먼저 인정하고, “정보와 과정으로 바꾸면?”이라고 한 단계 더 묻습니다.</p></div>"
    },
    {
      "key": "D",
      "title": "알고 싶은 것이 다르면 센서도 달라진다",
      "subtitle": "필요한 정보에서 센서 선택으로",
      "html": "\n<p>센서를 먼저 고르기보다 <b>“무엇을 알아내야 하는가?”</b>를 먼저 생각하면 목적에 맞는 구성요소를 고르기 쉽습니다.</p>\n<table class=\"tbl\"><tr><th>알아내고 싶은 정보</th><th>활용할 수 있는 센서의 예</th></tr><tr><td>주변의 밝기</td><td>빛 센서</td></tr><tr><td>온도</td><td>온도 센서</td></tr><tr><td>소리의 크기</td><td>소리 센서</td></tr><tr><td>움직임·기울기</td><td>가속도 센서</td></tr><tr><td>물체와의 거리</td><td>거리 센서</td></tr><tr><td>흙의 수분 상태</td><td>수분 센서</td></tr></table>\n<div class=\"note\">모든 센서가 마이크로비트 안에 들어 있는 것은 아닙니다. 필요하면 외부 센서를 연결할 수도 있습니다.</div>\n<div class=\"activity\"><b>센서 선택 탐정 ①</b><p>미술 작품을 운반하는 동안 상자가 크게 기울어진 적이 있었는지 확인하려고 합니다.</p><p>필요한 정보: <input class=\"mini-in\" type=\"text\" placeholder=\"먼저 정보부터\"></p><p>적절한 센서: <input class=\"mini-in\" type=\"text\" placeholder=\"센서\"></p><p>선택 이유</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>센서 선택 탐정 ②</b><p>악기를 연주할 때 소리 크기가 어떻게 달라지는지 관찰하려고 하면서 온도 센서를 선택했습니다. 이 선택에서 다시 생각할 점은 무엇일까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예시 답안 · 발문</div><p><b>탐정 ①</b> · 필요한 정보는 상자의 움직임·기울기, 센서는 가속도 센서.</p><p><b>탐정 ②</b> · 알아내려는 정보가 소리의 크기이므로 그 정보를 감지할 수 있는 센서를 선택해야 합니다.</p><p><b>권장 발문</b> · 학생이 센서 이름부터 말하면 “좋아. 그 센서가 우리에게 알려 줄 정보는 정확히 뭐지?”라고 되묻습니다.</p></div>"
    },
    {
      "key": "E",
      "title": "만들 수 있다고 해서 항상 필요한 걸까?",
      "subtitle": "필요성과 가치를 상황에서 판단하기",
      "html": "\n<div class=\"hook\"><b>비교 상황</b><br>과학실의 식물 상태를 살펴보려 합니다. A는 사람이 필요할 때 직접 확인하는 방법, B는 센서로 상태를 측정해 정보를 확인하는 방법입니다.</div>\n<div class=\"activity\"><b>상황에 따라 판단하기</b><p>① 딱 한 번 간단히 확인하면 되는 상황에서는 어느 방법이 더 적절할까요? 이유도 짧게 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea><p>② 사람이 없는 동안에도 상태 변화를 여러 번 확인해야 한다면 어느 방법이 더 의미 있을까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<p>피지컬 컴퓨팅 시스템의 가치는 단순히 “자동이라서 좋다”로 정하지 않습니다. 반복 확인 감소, 위험이나 변화의 빠른 파악, 정보 접근, 시간·자원 활용 같은 도움을 살펴볼 수 있습니다.</p>\n<div class=\"note\"><b>한편으로</b> 설치 비용, 오류 가능성, 유지·관리, 에너지 사용, 개인정보처럼 함께 고려해야 할 점도 있습니다.</div>\n<div class=\"quiz\" data-answer=\"2\"><div class=\"qtext\">“사람 대신 컴퓨터가 자동으로 하는 시스템이면 언제나 더 좋은 방법이다.”라는 주장에 대한 판단으로 가장 적절한 것은?</div><div class=\"opts\"><div class=\"opt\">맞다. 컴퓨터는 실수하지 않는다.</div><div class=\"opt\">맞다. 자동화할 수 있는 것은 모두 자동화해야 한다.</div><div class=\"opt\">상황에 따라 도움과 함께 비용·오류·관리 문제 등도 고려해야 한다.</div><div class=\"opt\">피지컬 컴퓨팅은 생활 문제 해결에 사용할 수 없다.</div></div><div class=\"feedback\"></div></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 수업 운영</div><p><b>①</b> 한 번 확인이면 A도 충분히 적절할 수 있습니다. <b>②</b> 반복 확인이 필요하면 B의 장점이 커질 수 있습니다.</p><p><b>확인 문제</b> · ③</p><p><b>지도 포인트</b> · ‘기술 있음 = 무조건 좋음’으로 결론 내리지 않게 합니다. 기능과 가치 판단은 서로 다른 질문입니다.</p></div>"
    }
  ],
  "extension": false,
  "wrapup": "<div class=\"topic-wrapup\"><b>01 핵심 정리</b><div class=\"summary-grid\"><div class=\"summary-item\"><b>피지컬 컴퓨팅</b><br>현실과 상호작용</div><div class=\"summary-item\"><b>구성요소</b><br>감지·처리·출력 역할</div><div class=\"summary-item\"><b>정보 흐름</b><br>입력→처리→출력</div><div class=\"summary-item\"><b>센서 선택</b><br>필요한 정보에서 출발</div><div class=\"summary-item\"><b>가치 판단</b><br>도움과 고려점 함께 보기</div></div></div>"
});


LESSONS.push({
  "id": "h02",
  "area": "phys",
  "no": "02",
  "title": "마이크로비트 시작하기",
  "subtitle": "기기와 MakeCode를 익히고 첫 프로그램을 실제 장치에서 실행합니다.",
  "meta": {
    "tool": "MakeCode",
    "device": "기기 또는 시뮬레이터",
    "prereq": "01",
    "concepts": "기기구성·MakeCode·HEX"
  },
  "sections": [
    {
      "key": "A",
      "title": "마이크로비트 살펴보기",
      "subtitle": "기기에서 입력·출력·연결 부분 찾기",
      "html": "\n<p>마이크로비트는 작은 크기 안에 입력·처리·출력·통신에 활용할 수 있는 여러 기능을 갖춘 컴퓨팅 장치입니다. 보드 안의 <b>마이크로컨트롤러</b>가 프로그램을 실행하며 입력 정보를 처리하고 출력을 제어합니다.</p>\n<table class=\"tbl\"><tr><th>부분</th><th>역할의 예</th></tr><tr><td>A·B 버튼</td><td>사람이 직접 누르는 입력</td></tr><tr><td>5×5 LED 화면</td><td>그림·숫자·문자 등을 나타내는 출력</td></tr><tr><td>가속도 센서</td><td>움직임·방향 변화 감지</td></tr><tr><td>빛 감지 기능</td><td>주변 밝기 값을 확인</td></tr><tr><td>온도 관련 측정 기능</td><td>온도와 관련된 값을 확인</td></tr><tr><td>마이크(V2)</td><td>소리 크기 감지</td></tr><tr><td>스피커(V2)</td><td>소리 출력</td></tr><tr><td>핀</td><td>외부 장치 연결</td></tr><tr><td>USB 연결</td><td>컴퓨터와 연결·프로그램 전송</td></tr></table>\n<div class=\"activity\"><b>실물 찾기 미션</b><p>실제 마이크로비트를 손에 들고 세 가지를 찾아 적어 봅시다.</p><p>사람이 직접 누르는 입력: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>눈으로 결과를 보는 출력: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>외부 장치를 연결하는 부분: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n<div class=\"activity\"><b>한 단계 더</b><p>가속도 센서는 버튼처럼 사람이 직접 누르지 않아도 입력을 만들 수 있습니다. 어떤 상태가 입력 정보가 될 수 있을까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 지도 포인트</div><p><b>실물 찾기</b> · A/B 버튼 / 5×5 LED / 핀</p><p><b>한 단계 더</b> · 움직임, 기울어진 방향, 흔들림, 방향 변화 등.</p><p><b>지도</b> · 부품 이름 암기에 시간을 과하게 쓰지 말고 “이 부품은 입력·처리·출력 중 어떤 역할을 할까?”를 연결합니다.</p></div>"
    },
    {
      "key": "B",
      "title": "MakeCode 화면 익히기",
      "subtitle": "블록을 찾고 연결하고 실행 결과 확인하기",
      "html": "\n<p>MakeCode에서는 블록을 조합해 프로그램을 만들고 화면 속 <b>시뮬레이터</b>에서 결과를 먼저 확인할 수 있습니다.</p>\n<div class=\"mini-grid\"><div><b>① 시뮬레이터</b><br>실행 결과 미리 확인</div><div><b>② 블록 도구상자</b><br>기능별 블록 찾기</div><div><b>③ 작업 공간</b><br>블록을 연결해 프로그램 구성</div><div><b>④ 프로젝트 이름</b><br>작업 구분</div><div><b>⑤ 다운로드</b><br>프로그램 저장·전송</div></div>\n<div class=\"activity checklist\"><b>MakeCode 탐색 미션</b><p>□ 기본 메뉴 열기　□ 입력 메뉴 열기　□ 블록 하나 끌어오기　□ 블록 삭제하기　□ 시뮬레이터 보기　□ 프로젝트 이름 바꾸기</p></div>\n<div class=\"activity\"><b>생각해 보기</b><p>잘못 가져온 블록 하나 때문에 프로그램을 처음부터 다시 만들 필요가 있을까요? 이유를 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예시 답안 · 수업 운영</div><p><b>예시</b> · 다시 만들 필요는 없습니다. 잘못 가져온 블록만 삭제하거나 옮기면 됩니다.</p><p><b>운영</b> · 여기서는 코딩 개념을 많이 설명하기보다 학생이 “어디서 찾고, 어디에 놓고, 어디서 결과를 보는지” 스스로 찾게 합니다.</p><p><b>자주 막히는 지점</b> · 블록을 가져왔지만 서로 연결하지 않음 / 시뮬레이터를 보지 않고 바로 다운로드하려 함.</p></div>"
    },
    {
      "key": "C",
      "title": "첫 프로그램 만들어 보기",
      "subtitle": "시뮬레이터에서 실행해 보는 짧은 성공 경험",
      "html": "\n<div class=\"hook\"><b>첫 성공 경험</b> · 이번에는 LED 기능을 깊게 배우기보다 “내가 만든 프로그램이 실행되는 과정”을 경험합니다.</div>\n<p><b>실행 전 예상</b> · 시작할 때 원하는 아이콘 하나를 표시하도록 만들면 어떤 일이 일어날까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea>\n<div class=\"activity\"><b>만들어 보기</b><ol class=\"clean\"><li><code>시작하면</code> 블록을 확인합니다.</li><li>아이콘을 표시하는 블록을 찾아 연결합니다.</li><li>원하는 아이콘을 고릅니다.</li><li>시뮬레이터에서 결과를 확인합니다.</li></ol><p>내가 선택한 아이콘: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>예상과 달랐다면 무엇을 확인했나요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>빠른 변형</b><p>아이콘을 다른 모양으로 바꾸어 다시 실행하고, 프로그램에서 바꾼 부분을 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예상 결과 · 막힐 때</div><p><b>예상</b> · 프로그램이 시작되면 선택한 아이콘이 LED 화면에 나타납니다.</p><p><b>막힐 때 순서</b> · 아이콘 블록이 시작 블록 안에 연결됐는가 → 원하는 아이콘인가 → 시뮬레이터가 실행 중인가.</p><p><b>발문</b> · “네가 예상한 결과와 실제 결과가 처음 달라지는 지점은 어디야?”라고 물어 디버깅 습관의 씨앗을 만듭니다.</p></div>"
    },
    {
      "key": "D",
      "title": "실제 마이크로비트에서 실행하기",
      "subtitle": "HEX 파일과 실제 기기 전송·확인",
      "html": "\n<p>시뮬레이터에서 확인한 프로그램은 학교에서 안내하는 방법으로 실제 마이크로비트에 전송해 실행할 수 있습니다.</p>\n<div class=\"flow-strip\"><span>MakeCode 작성</span><b>→</b><span>시뮬레이터 확인</span><b>→</b><span>.hex 저장·전송</span><b>→</b><span>실제 기기 실행</span></div>\n<div class=\"concept-box\"><b>.hex 파일</b> · MakeCode에서 만든 프로그램을 마이크로비트에서 실행할 수 있도록 저장한 파일입니다. 수업에서 선생님이 .hex 제출을 안내하면 이 프로그램 파일을 제출하면 됩니다.</div>\n<div class=\"activity\"><b>실제 기기 확인</b><p>시뮬레이터에서 본 아이콘과 실제 기기에서 본 결과가 같았나요?</p><p><input class=\"mini-in\" type=\"text\" placeholder=\"같았다 / 달랐다\"></p><p>두 환경의 차이점을 한 가지 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"trouble-card\"><b>시뮬레이터는 되는데 실제 기기만 안 된다면?</b><br>프로그램을 전부 다시 만들기보다 USB 연결 → 다운로드·전송 → 실제 기기 상태 순으로 먼저 확인합니다.</div>\n<div class=\"submit-note\">📤 <b>수업 제출이 필요한 경우</b> · 선생님이 안내한 Google Classroom 과제에 완성한 <b>.hex 파일</b>을 제출합니다.</div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예시 답안 · 기기 문제 분리</div><p><b>비교 예시</b> · 시뮬레이터는 화면 속 가상 기기이고, 실제 마이크로비트에서는 실제 LED가 켜집니다. 같은 프로그램이지만 실제 기기에서는 주변 환경과 실제 센서를 사용할 수 있습니다.</p><p><b>진단</b> · 시뮬레이터도 안 됨 → 프로그램 확인 / 시뮬레이터는 되지만 실제 기기만 안 됨 → 연결·전송 과정 먼저 확인.</p><p><b>운영</b> · 학교 컴퓨터에서 실제로 사용할 전송 방법 하나를 주 방법으로 안내하고, 다른 방법은 필요할 때만 보충합니다.</p></div>"
    }
  ],
  "extension": false
});

LESSONS.push({
  "id": "h03",
  "area": "phys",
  "no": "03",
  "title": "입력과 출력 다루기",
  "subtitle": "LED와 버튼·이벤트를 연결해 사용자의 행동에 반응하는 장치를 만듭니다.",
  "meta": {
    "tool": "MakeCode",
    "device": "기기 또는 시뮬레이터",
    "prereq": "02",
    "concepts": "LED·버튼·이벤트"
  },
  "sections": [
    {
      "key": "A",
      "title": "LED로 정보를 표현하기",
      "subtitle": "25개의 LED로 숫자·문자·상태 표현",
      "html": "\n<p>마이크로비트 앞면에는 5×5, 모두 <b>25개의 LED</b>가 있습니다. 같은 화면이라도 숫자·문자·아이콘·직접 만든 그림처럼 다양한 방식으로 정보를 전달할 수 있습니다.</p>\n<table class=\"tbl\"><tr><th>표현</th><th>어울리는 상황</th></tr><tr><td>숫자</td><td>정확한 값을 알려 줄 때</td></tr><tr><td>아이콘·기호</td><td>상태나 의미를 빠르게 전달할 때</td></tr><tr><td>문자열</td><td>짧은 메시지를 전달할 때</td></tr><tr><td>직접 켠 LED</td><td>나만의 표식·도트 그림</td></tr></table>\n<div class=\"activity\"><b>표현 실험</b><p>① 숫자 하나 ② 원하는 아이콘 ③ 짧은 문자열 ④ 나만의 LED 기호를 차례로 실행해 봅시다.</p><p>정확한 값 전달에 가장 적합했던 방법: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>상태를 빠르게 알아보기 좋았던 방법: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n<div class=\"activity\"><b>친구에게 통하는 기호?</b><p>‘준비됨 / 잠시 기다림’처럼 두 상태를 서로 다른 기호로 만들어 친구에게 보여 줍니다. 의미를 알려 주지 않아도 구별하기 쉬웠나요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"quiz\" data-answer=\"1\"><div class=\"qtext\">측정값 26과 27을 정확히 구별해야 한다면 가장 적절한 출력은?</div><div class=\"opts\"><div class=\"opt\">하트/웃음 아이콘만 사용</div><div class=\"opt\">숫자로 값 표시</div><div class=\"opt\">LED 한 점만 켜기</div><div class=\"opt\">매번 다른 그림 표시</div></div><div class=\"feedback\"></div></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 활동 재미 조절</div><p><b>표현 실험</b> · 정확한 값은 숫자, 상태를 빠르게 전달할 때는 아이콘·기호가 유리할 수 있습니다.</p><p><b>확인</b> · ②</p><p><b>발문</b> · “아이콘은 숫자보다 나쁜 출력일까?” → 목적에 따라 적절한 표현이 다름을 정리합니다.</p><p><b>운영</b> · 도트 그림 디자인에 너무 오래 걸리면 ‘예쁨’보다 두 상태가 구별되는지에 초점을 돌립니다.</p></div>"
    },
    {
      "key": "B",
      "title": "버튼으로 입력하기",
      "subtitle": "A·B·A+B 입력에 서로 다른 역할 주기",
      "html": "\n<p>A와 B 버튼은 사용자가 직접 조작할 수 있는 <b>입력 장치</b>입니다. 프로그램에서는 “버튼이 눌린 사건”을 이용해 원하는 동작을 실행할 수 있습니다.</p>\n<div class=\"code\">A 버튼을 누르면 → ← 표시\nB 버튼을 누르면 → → 표시\nA+B 버튼을 누르면 → 화면 지우기</div>\n<div class=\"activity\"><b>실행 전 예측</b><p>A를 누른 뒤 B를 누르면 화면은 어떻게 변할까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea><p>실제 결과</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>역할 직접 정하기</b><p>A와 B가 서로 다른 정보를 전달하도록 역할을 정해 구현해 보세요.</p><p>A 역할: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>B 역할: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예상 결과 · 지도 포인트</div><p><b>예상</b> · A를 누르면 왼쪽 화살표가 보이고, 이어 B를 누르면 오른쪽 화살표로 바뀝니다.</p><p><b>활동</b> · 고정 답 없음. 두 버튼의 의미와 출력이 서로 구별되면 됩니다.</p><p><b>지도</b> · A+B는 기본 입력 이벤트로만 경험하게 하고 점수 확인·누적 기능과 연결하지 않습니다.</p></div>"
    },
    {
      "key": "C",
      "title": "이벤트로 반응하기",
      "subtitle": "“어떤 일이 일어났을 때” 실행되는 프로그램",
      "html": "\n<div class=\"concept-box\"><b>이벤트(event)</b> · 프로그램에서 특정 일이 일어났을 때 그에 맞는 명령을 실행하도록 하는 방식입니다. 버튼 자체가 이벤트라기보다 <b>버튼이 눌리는 사건</b>이 이벤트입니다.</div>\n<div class=\"mini-grid\"><div><b>시작하면</b><br>프로그램이 시작될 때 실행</div><div><b>A 버튼을 누르면</b><br>A 버튼 사건이 생길 때 실행</div></div>\n<div class=\"activity\"><b>두 프로그램 비교</b><p>① 시작하면 숫자 1 표시 / ② A 버튼을 누르면 숫자 1 표시</p><p>가장 큰 차이를 설명해 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"quiz\" data-answer=\"1\"><div class=\"qtext\">관람객이 버튼을 누른 순간에만 안내 화면을 보여 주려면 더 알맞은 방식은?</div><div class=\"opts\"><div class=\"opt\">시작하면</div><div class=\"opt\">버튼을 눌렀을 때</div><div class=\"opt\">계속 반복만 사용</div><div class=\"opt\">무작위 수 만들기</div></div><div class=\"feedback\"></div></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 오개념</div><p><b>비교</b> · ①은 시작하자마자 실행되고 ②는 A 버튼이 눌려야 실행됩니다.</p><p><b>확인</b> · ②</p><p><b>오개념</b> · ‘이벤트 = 버튼’으로 외우면 “흔들림도 이벤트가 될 수 있을까?” 같은 질문으로 사건의 개념을 넓힙니다.</p></div>"
    },
    {
      "key": "D",
      "title": "입력과 출력을 연결해 작은 장치 만들기",
      "subtitle": "상태 선택기 미니 프로젝트",
      "html": "\n<div class=\"hook\"><b>미니 상태 선택기</b> · A와 B 버튼에 서로 다른 상태를 정하고, LED에서 두 상태가 분명히 구별되도록 표현합니다.</div>\n<div class=\"activity\"><b>1. 간단히 설계</b><p>A 상태: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　표현: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>B 상태: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　표현: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n<div class=\"activity\"><b>2. 구현·테스트</b><p>□ A 버튼 결과 확인　□ B 버튼 결과 확인　□ 두 출력이 서로 구별됨</p><p>처음 생각한 출력 중 하나를 다른 표현 방식으로 바꿔 보세요.</p><p>바꾸기 전: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　바꾼 뒤: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>어느 쪽이 더 알아보기 쉬웠고 왜 그런가요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 관찰 포인트 · 막힐 때</div><p><b>고정 모범 프로그램 없음.</b> 입력이 발생하고 → 프로그램에서 정한 동작이 실행되고 → 출력으로 결과가 나타나는 흐름을 경험하면 됩니다.</p><p><b>관찰</b> · 이벤트 블록 밖에 출력이 떨어져 있지 않은가 / 두 상태가 실제로 구별되는가 / 학생이 자신이 정한 의미를 설명할 수 있는가.</p><p><b>지원 질문</b> · “A를 눌렀을 때 무엇이 일어나기로 했지?” → “그 블록은 A 이벤트 안에 있니?”</p></div>"
    }
  ],
  "extension": false
});

LESSONS.push({
  "id": "h04",
  "area": "phys",
  "no": "04",
  "title": "값을 기억하고 판단하기",
  "subtitle": "변수·조건·경계값·무작위를 마이크로비트에서 눈에 보이는 결과로 확인합니다.",
  "meta": {
    "tool": "MakeCode",
    "device": "기기 또는 시뮬레이터",
    "prereq": "03",
    "concepts": "변수·조건·경계값·무작위"
  },
  "sections": [
    {
      "key": "A",
      "title": "값을 기억하는 변수",
      "subtitle": "프로그램이 값을 저장하고 다시 사용하기",
      "html": "\n<p>프로그램에서 값을 저장해 두고 나중에 다시 사용할 수 있는 공간을 <b>변수</b>라고 합니다.</p>\n<div class=\"code\">시작하면: level ← 0\nA 버튼을 누르면: level 표시</div>\n<div class=\"activity\"><b>실행 전 예측</b><p>프로그램을 시작한 뒤 A 버튼을 누르면 어떤 숫자가 나타날까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>이름 바꾸기 생각 실험</b><p>변수 이름을 <code>level</code>에서 <code>banana</code>로 바꾸면 저장된 숫자의 기능도 자동으로 달라질까요? 이유를 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 설명법</div><p><b>예측</b> · 0</p><p><b>이름 바꾸기</b> · 달라지지 않습니다. 변수 이름은 저장 공간을 구별하기 위한 이름입니다.</p><p><b>설명</b> · “이름 붙은 상자” 비유를 쓰되, 실제로는 프로그램이 값을 저장하고 바꾸는 공간이라는 정확한 개념으로 연결합니다.</p></div>"
    },
    {
      "key": "B",
      "title": "저장된 값을 바꾸고 눈으로 확인하기",
      "subtitle": "증가·감소와 미니 게이지",
      "html": "\n<div class=\"code\">시작하면: level ← 0\nA 버튼: level을 1 증가 → level 표시\nB 버튼: level을 1 감소 → level 표시</div>\n<div class=\"activity\"><b>값의 여행</b><p>처음 값이 0일 때 A → A → B → A 순서로 누릅니다.</p><p>0 → <input class=\"mini-in\" type=\"text\" placeholder=\"\"> → <input class=\"mini-in\" type=\"text\" placeholder=\"\"> → <input class=\"mini-in\" type=\"text\" placeholder=\"\"> → <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>실제 결과: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n<div class=\"activity\"><b>눈으로 보이는 변수</b><p>level 값이 커질수록 켜지는 LED 칸의 수가 늘어나도록 <b>미니 게이지</b>를 만들어 봅시다. 값과 화면 변화가 어떻게 연결되는지 관찰해 보세요.</p><p>가장 알아보기 쉬웠던 level 값과 화면 모습:</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 재미 보강 포인트</div><p><b>값의 여행</b> · 0 → 1 → 2 → 1 → 2</p><p><b>미니 게이지</b> · 완성 형태를 하나로 고정하지 않습니다. 변수 값 변화가 LED 표현 변화로 연결되면 됩니다.</p><p><b>오개념</b> · “1 증가”를 “1로 정하기”와 혼동하면 현재 값이 8일 때 각각 결과가 무엇인지 비교합니다.</p></div>"
    },
    {
      "key": "C",
      "title": "조건에 따라 다르게 반응하기",
      "subtitle": "참·거짓과 비교 조건",
      "html": "\n<p>조건문은 값이 어떤 기준을 만족하는지 확인하고 결과에 따라 서로 다른 동작을 하게 합니다.</p>\n<div class=\"code\">만약 level ≥ 5 이면 → ↑ 표시\n아니면 → ↓ 표시</div>\n<div class=\"activity\"><b>예측표</b><table class=\"tbl\"><tr><th>level</th><th>내 예상</th><th>실제</th></tr><tr><td>2</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>5</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>8</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr></table></div>\n<div class=\"activity\"><b>기호 하나가 만드는 차이</b><p>조건이 <code>level ≥ 5</code>에서 <code>level &gt; 5</code>로 바뀌면 level=5의 결과는 어떻게 달라질까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 경계값 지도</div><p><b>예측</b> · 2는 ↓ / 5는 ↑ / 8은 ↑.</p><p><b>기호 비교</b> · ≥5에는 5가 포함되지만 &gt;5에는 5가 포함되지 않습니다.</p><p><b>지도</b> · 수학 기호 암기 문제로 만들지 말고 4·5·6 같은 값을 실제 넣어 결과를 비교합니다.</p></div>"
    },
    {
      "key": "D",
      "title": "기준 바로 옆을 시험해 보기",
      "subtitle": "경계값으로 조건을 점검하는 습관",
      "html": "\n<div class=\"concept-box\"><b>경계값 테스트</b> · 조건의 기준이 20이라면 19·20·21처럼 기준 바로 아래·기준 자체·기준 바로 위를 시험하면 조건이 의도대로 작동하는지 확인하기 쉽습니다.</div>\n<div class=\"quiz\" data-answer=\"1\"><div class=\"qtext\">조건 number &lt; 20을 점검할 때 특히 확인할 가치가 큰 세 값은?</div><div class=\"opts\"><div class=\"opt\">1, 2, 3</div><div class=\"opt\">19, 20, 21</div><div class=\"opt\">40, 50, 60</div><div class=\"opt\">7, 12, 37</div></div><div class=\"feedback\"></div></div>\n<div class=\"activity\"><b>내 조건 시험 설계</b><p>내가 정한 조건: <input class=\"mini-in\" type=\"text\" placeholder=\"예: number ≥ 12\"></p><p>기준 주변에서 시험할 값 세 개: <input class=\"mini-in\" type=\"text\" placeholder=\"\"> / <input class=\"mini-in\" type=\"text\" placeholder=\"\"> / <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>왜 이 값들을 골랐나요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 정답 · 수업 가치</div><p><b>확인</b> · ②</p><p><b>인정</b> · 학생이 자기 조건의 경계 주변 값을 고르고 그 이유를 설명하면 됩니다.</p><p><b>지도 유의</b> · 특정 센서의 기준값을 정답처럼 제시하기보다, 조건을 만들면 기준 주변 값을 시험해 보는 일반적인 문제 해결 습관에 집중합니다.</p></div>"
    },
    {
      "key": "E",
      "title": "무작위 수 활용하기",
      "subtitle": "범위 안에서 예측하기 어려운 값 만들기",
      "html": "\n<p>실행할 때마다 결과를 정확히 예측하기 어렵게 만들고 싶다면 <b>무작위 수</b>를 사용할 수 있습니다.</p>\n<div class=\"activity\"><b>숫자 추첨기</b><p>B 버튼을 누르면 1~6 사이의 무작위 수를 만들어 변수 <code>pick</code>에 저장하고 표시합니다.</p><p>5번 실행 결과: <input class=\"mini-in\" type=\"text\" placeholder=\"\"> / <input class=\"mini-in\" type=\"text\" placeholder=\"\"> / <input class=\"mini-in\" type=\"text\" placeholder=\"\"> / <input class=\"mini-in\" type=\"text\" placeholder=\"\"> / <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n<div class=\"activity\"><b>무작위 오해 잡기</b><p>같은 숫자가 두 번 연속 나왔습니다. “무작위라면 같은 숫자가 연속으로 나오면 안 된다”는 주장에 동의하나요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"quiz\" data-answer=\"2\"><div class=\"qtext\">1~6 사이의 무작위 수에 대한 설명으로 가장 적절한 것은?</div><div class=\"opts\"><div class=\"opt\">여섯 번 실행하면 반드시 1~6이 한 번씩 나온다.</div><div class=\"opt\">항상 가운데 값이 더 많이 나온다.</div><div class=\"opt\">한 번 실행할 때 1~6 중 하나가 선택될 수 있다.</div><div class=\"opt\">나오는 순서를 미리 정확히 예측할 수 있다.</div></div><div class=\"feedback\"></div></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 지도 포인트</div><p><b>무작위 오해</b> · 동의하지 않습니다. 범위 안에서 같은 값이 연속으로 선택될 수도 있습니다.</p><p><b>확인</b> · ③</p><p><b>지도</b> · 이번 활동에서는 무작위 수의 범위와 변수에 저장되는 값의 변화를 정확히 이해하는 데 집중합니다.</p></div>"
    }
  ],
  "extension": false
});

LESSONS.push({
  "id": "h05",
  "area": "phys",
  "no": "05",
  "title": "움직임을 입력으로 사용하기",
  "subtitle": "가속도 센서로 움직임과 방향 변화를 감지하고 이벤트로 활용합니다.",
  "meta": {
    "tool": "MakeCode",
    "device": "기기 또는 시뮬레이터",
    "prereq": "04",
    "concepts": "가속도센서·기울기·이벤트"
  },
  "sections": [
    {
      "key": "A",
      "title": "움직임도 정보가 될까?",
      "subtitle": "가속도 센서로 물리적 움직임 감지",
      "html": "\n<p>마이크로비트의 <b>가속도 센서</b>를 이용하면 기기의 움직임이나 방향 변화를 입력 정보로 활용할 수 있습니다.</p>\n<div class=\"activity\"><b>입력 메뉴 탐색</b><p>MakeCode 입력 메뉴에서 움직임과 관련된 항목을 세 가지 찾아 적어 보세요.</p><p>① <input class=\"mini-in\" type=\"text\" placeholder=\"\">　② <input class=\"mini-in\" type=\"text\" placeholder=\"\">　③ <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n<div class=\"activity\"><b>생각해 보기</b><p>버튼 입력과 가속도 센서 입력의 가장 큰 차이는 무엇이라고 생각하나요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예시 답안 · 오개념</div><p><b>탐색</b> · 흔들림, 왼쪽/오른쪽 기울임, 자유 낙하 등 MakeCode에 보이는 항목을 인정합니다.</p><p><b>차이</b> · 버튼은 사람이 직접 누르는 입력이고, 가속도 센서는 기기 자체의 움직임·방향 변화가 입력이 될 수 있습니다.</p><p><b>오개념</b> · 가속도 센서를 단순히 ‘속도 측정 센서’ 또는 ‘흔들기 센서’ 하나로만 축소하지 않습니다.</p></div>"
    },
    {
      "key": "B",
      "title": "기울기와 방향 변화 알아보기",
      "subtitle": "실제 기기를 움직여 방향과 출력 연결",
      "html": "\n<div class=\"activity\"><b>방향 표시 실험</b><p>왼쪽으로 기울이면 ←, 오른쪽으로 기울이면 →가 나타나도록 만들어 봅시다.</p><p>평평하게 두었을 때 예상: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>왼쪽으로 기울였을 때 예상: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>오른쪽으로 기울였을 때 예상: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>실제와 달랐던 점</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>표시 바꾸기</b><p>화살표 대신 서로 다른 두 기호를 직접 정해 친구가 방향을 구별할 수 있는지 시험합니다.</p><p>왼쪽 기호: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　오른쪽 기호: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>친구 테스트 결과</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예상 결과 · 활동 포인트</div><p>설정한 방향 이벤트에 따라 각각 지정한 표시가 나타납니다. 평평하게 두었을 때는 해당 기울기 이벤트가 발생하지 않는 것이 일반적인 예상입니다.</p><p><b>활동 포인트</b> · 그림의 예쁨보다 “어느 방향인지 정보가 구별되는가”를 봅니다.</p></div>"
    },
    {
      "key": "C",
      "title": "움직임도 이벤트가 된다",
      "subtitle": "가속도 센서와 이벤트 연결",
      "html": "\n<div class=\"concept-box\">앞에서 버튼을 누르는 사건을 이벤트로 사용했습니다. 마이크로비트에서는 <b>특정 움직임이 감지되는 사건</b>도 이벤트가 될 수 있습니다.</div>\n<div class=\"activity\"><b>비교</b><p>① A 버튼을 누르면 아이콘 표시<br>② 특정 움직임이 감지되면 아이콘 표시</p><p>두 프로그램의 입력 방식이 어떻게 다른가요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>빠른 실습 · 흔들림 이벤트 확인</b><p>MakeCode에서 <b>흔들림(shake)</b> 이벤트를 찾아, 마이크로비트를 흔들었을 때 자신이 고른 아이콘 하나가 나타나게 해 봅시다.</p><p>내가 고른 표시: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>실제로 흔들었을 때 예상대로 반응했나요? <input class=\"mini-in\" type=\"text\" placeholder=\"예/아니오\"></p></div>\n<div class=\"activity\"><b>탐구 미션</b><p>흔들림 외에 서로 다른 움직임 두 가지를 골라 각각 구별 가능한 결과를 표시해 봅니다.</p><p>움직임 1: <input class=\"mini-in\" type=\"text\" placeholder=\"\"> → 표시 <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>움직임 2: <input class=\"mini-in\" type=\"text\" placeholder=\"\"> → 표시 <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>친구가 결과를 구별하기 어려웠다면 어떻게 바꿀 수 있을까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 지도 유의</div><p><b>비교</b> · ①은 사용자가 버튼을 직접 누르는 사건, ②는 기기의 물리적 움직임 자체가 사건이 됩니다.</p><p><b>빠른 실습</b> · 흔들림(shake)이 실제로 하나의 움직임 이벤트로 작동하는지 확인하는 데 목적이 있습니다. 아이콘 모양은 자유롭게 둡니다.</p><p><b>탐구</b> · 정해진 답 없음. 흔들림 외의 두 움직임과 결과가 실제로 구별되면 됩니다.</p><p><b>지도 유의</b> · 흔들림 이벤트 자체는 충분히 익히되 특정 점수·초기화 기능과 연결하지 않습니다. 가속도 센서를 흔들기 하나로 이해하지 않도록 기울기·방향 변화 등 여러 입력도 함께 탐색합니다.</p></div>"
    },
    {
      "key": "D",
      "title": "움직임 탐정 활동",
      "subtitle": "필요한 정보와 가속도 센서의 관계 설명",
      "html": "\n<div class=\"hook\"><b>움직임 탐정</b> · 작은 상자를 옮기는 동안 어느 방향으로 크게 움직였는지 확인하려고 합니다.</div>\n<p>알아내야 할 정보: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>가속도 센서를 사용할 수 있다고 생각한 이유</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea>\n<div class=\"quiz\" data-answer=\"1\"><div class=\"qtext\">이 상황에서 가장 관련 있는 입력 정보는?</div><div class=\"opts\"><div class=\"opt\">LED에 표시되는 숫자</div><div class=\"opt\">가속도 센서가 감지한 움직임·방향 변화</div><div class=\"opt\">스피커의 음량</div><div class=\"opt\">문자열의 길이</div></div><div class=\"feedback\"></div></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 정답 · 연결 질문</div><p><b>예시</b> · 상자의 움직임 또는 기울어진 방향. 가속도 센서가 움직임·방향 변화를 감지할 수 있기 때문입니다.</p><p><b>확인</b> · ②</p><p><b>연결</b> · “가속도 센서를 선택하기 전에 우리가 먼저 생각한 것은?” → 필요한 정보.</p></div>"
    }
  ],
  "extension": false
});

LESSONS.push({
  "id": "h06",
  "area": "phys",
  "no": "06",
  "title": "빛을 측정하고 해석하기",
  "subtitle": "빛 센서값을 직접 측정·비교하고 반복과 기준 설정의 의미를 탐구합니다.",
  "meta": {
    "tool": "MakeCode",
    "device": "기기 또는 시뮬레이터",
    "prereq": "05",
    "concepts": "빛센서·반복측정·기준값"
  },
  "sections": [
    {
      "key": "A",
      "title": "밝음과 어두움을 데이터로 바꾸기",
      "subtitle": "현실 상태를 센서값으로 표현",
      "html": "\n<p>사람은 “밝다·어둡다”고 느끼지만 프로그램은 비교하고 처리할 수 있는 <b>데이터</b>가 필요합니다. 빛 센서를 이용하면 현실의 밝기를 값으로 표현할 수 있습니다.</p>\n<div class=\"flow-strip\"><span>현실의 밝기</span><b>→</b><span>센서가 측정</span><b>→</b><span>숫자 데이터</span><b>→</b><span>프로그램에서 활용</span></div>\n<div class=\"activity\"><b>생각해 보기</b><p>사람의 “밝다/어둡다”라는 느낌 대신 센서값으로 측정하면 어떤 점이 도움이 될까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예시 답안</div><p>사람마다 다르게 느낄 수 있는 상태를 숫자로 비교하거나 프로그램의 조건·기록에 사용할 수 있습니다.</p><p><b>주의</b> · 숫자가 나온다고 현실을 완벽히 아는 것은 아니라는 점은 뒤의 센서 한계와 연결합니다.</p></div>"
    },
    {
      "key": "B",
      "title": "빛 탐험 지도 만들기",
      "subtitle": "직접 측정하고 친구와 비교하는 탐구",
      "html": "\n<div class=\"activity\"><b>빛 탐험 지도</b><p>교실이나 주변에서 서로 다른 위치 3곳을 정해 두 번씩 측정합니다.</p><table class=\"tbl\"><tr><th>장소</th><th>1차</th><th>2차</th><th>관찰 특징</th></tr><tr><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr></table></div>\n<div class=\"activity\"><b>값으로 장소 맞히기</b><p>친구에게 장소 이름은 숨기고 측정값만 보여 줍니다. 친구는 어느 장소였을지 추측합니다.</p><p>센서값만으로 장소를 완벽하게 맞힐 수 있었나요? 그 결과에서 무엇을 알 수 있나요?</p><textarea class=\"write-area\" rows=\"3\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 수업 운영 · 관찰 포인트</div><p><b>고정 수치 정답 없음.</b> 환경이 달라질 때 측정값도 달라지고, 같은 곳에서도 측정값이 조금 달라질 수 있음을 관찰합니다.</p><p><b>재미 포인트</b> · 장소 맞히기는 꼭 맞히는 게임이 아닙니다. 틀렸다면 “왜 같은 값이 여러 환경에서 나올 수 있을까?”로 이어갑니다.</p><p><b>운영</b> · 이동 범위를 교실 안으로 제한해도 충분합니다.</p></div>"
    },
    {
      "key": "C",
      "title": "한 번만 측정하면 충분할까?",
      "subtitle": "반복 측정이 필요한 이유 비교",
      "html": "\n<div class=\"activity\"><b>한 번 측정 vs 계속 측정</b><p>프로그램 A는 시작할 때 빛의 값을 한 번 표시하고, 프로그램 B는 계속 반복하면서 현재 값을 표시합니다. 위치를 바꾸며 비교해 봅시다.</p><table class=\"tbl\"><tr><th></th><th>프로그램 A</th><th>프로그램 B</th></tr><tr><td>처음 값</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>장소 이동 뒤</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr></table><p>주변의 상태 변화를 계속 관찰해야 한다면 어느 방식이 더 적절한가요? 이유도 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 개념 깊이</div><p>상태 변화를 계속 관찰해야 한다면 반복해서 새로운 값을 읽는 프로그램 B가 적절합니다.</p><p><b>중요</b> · “센서면 무조건 계속 반복”은 아닙니다. 한 번 측정하는 목적이면 A도 적절할 수 있습니다. 목적에 따라 측정 방식이 달라집니다.</p></div>"
    },
    {
      "key": "D",
      "title": "기준을 정하고 다시 조정하기",
      "subtitle": "측정→기준 설정→실행→수정",
      "html": "\n<p>센서값을 두 상태로 나누려면 기준이 필요할 수 있습니다. 기준값은 교과서에 하나의 정답으로 정해진 숫자가 아니라 <b>목적과 실제 측정 결과를 보고 정하고, 실행해 보며 수정할 수 있는 값</b>입니다.</p>\n<div class=\"activity\"><b>내 측정 자료로 기준 만들기</b><p>앞에서 측정한 장소 두 곳을 골라 센서값으로 구별해 봅니다.</p><p>환경 1: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　대표값: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>환경 2: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　대표값: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>내가 정한 기준: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>그렇게 정한 이유</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>실행 → 수정</b><p>정한 기준을 프로그램에 넣고 두 장소에서 다시 시험합니다. 잘 구별되지 않았다면 기준을 바꿔 봅니다.</p><p>처음 기준: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　수정 기준: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>수정 이유</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"quiz\" data-answer=\"2\"><div class=\"qtext\">같은 빛 센서를 사용하지만 설치 장소와 사용 목적이 서로 다른 두 장치의 기준값에 대한 설명으로 가장 적절한 것은?</div><div class=\"opts\"><div class=\"opt\">같은 센서면 반드시 같은 기준값을 써야 한다.</div><div class=\"opt\">기준값은 무작위로 정해야 한다.</div><div class=\"opt\">실제 측정값과 목적에 따라 서로 다른 기준을 사용할 수도 있다.</div><div class=\"opt\">센서를 사용하면 기준값은 필요하지 않다.</div></div><div class=\"feedback\"></div></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 지도 유의</div><p><b>고정 기준값 없음.</b> 학생이 자기 측정 자료를 바탕으로 기준을 정하고, 실행 결과를 보고 수정하는 과정이 핵심입니다.</p><p><b>확인</b> · ③</p><p><b>절대 하지 않을 것</b> · “빛 센서는 몇으로 하면 된다”처럼 특정 숫자를 정답으로 제시하지 않습니다.</p></div>"
    }
  ],
  "extension": false
});

LESSONS.push({
  "id": "h07",
  "area": "phys",
  "no": "07",
  "title": "온도와 소리를 측정하기",
  "subtitle": "온도·소리 센서를 직접 관찰하고 센서값의 범위와 한계를 이해합니다.",
  "meta": {
    "tool": "MakeCode",
    "device": "기기 또는 시뮬레이터",
    "prereq": "06",
    "concepts": "온도센서·소리센서·측정한계"
  },
  "sections": [
    {
      "key": "A",
      "title": "온도값 관찰하기",
      "subtitle": "측정값과 환경 영향 비교",
      "html": "\n<p>마이크로비트에서는 온도와 관련된 값을 읽어 프로그램에서 사용할 수 있습니다. 다만 장치와 주변 환경의 영향을 받을 수 있으므로 전문 온도계와 완전히 같은 방식의 측정으로 생각하지 않습니다.</p>\n<div class=\"activity\"><b>손의 영향 실험</b><table class=\"tbl\"><tr><th>상황</th><th>측정값</th></tr><tr><td>책상 위에 잠시 둔 상태</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>잠시 손으로 감싼 뒤</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>다시 책상 위에서 기다린 뒤</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr></table><p>값이 달라졌다면 어떤 요인이 영향을 주었을까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>온도계와 비교(가능하면)</b><p>마이크로비트: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　교실 온도계: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>값이 다르면 어느 한쪽이 반드시 고장났다고 할 수 있을까요? 이유를 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예시 답안 · 정확한 설명</div><p><b>손의 영향</b> · 손의 열이 장치에 전달되어 값에 영향을 주었을 수 있습니다.</p><p><b>비교</b> · 값이 다르다는 이유만으로 고장이라고 단정할 수 없습니다. 측정 방식과 위치·환경이 다를 수 있습니다.</p><p><b>표현 주의</b> · 마이크로비트의 온도 관련 값은 보드·칩의 온도와 주변 환경의 영향을 받을 수 있습니다. “틀린 값”이라고 단정하지 말고 측정 방식과 목적의 차이를 설명합니다.</p></div>"
    },
    {
      "key": "B",
      "title": "소리 크기를 데이터로 보기",
      "subtitle": "소리의 내용과 크기를 구분하고 시각화",
      "html": "\n<p>마이크로비트 V2의 마이크를 이용하면 주변 <b>소리의 크기 정도</b>를 값으로 확인할 수 있습니다. 하지만 소리 크기를 감지하는 것과 말의 내용을 이해하는 것은 다른 일입니다.</p>\n<div class=\"activity\"><b>소리 크기 비교</b><table class=\"tbl\"><tr><th>상황</th><th>측정값</th></tr><tr><td>조용한 상태</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>평소 목소리</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>교사 신호에 맞춰 한 번 박수</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr></table><p>가장 큰 값이 나올 것이라고 예상한 상황: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>실제로 가장 큰 값: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n<div class=\"activity\"><b>소리를 눈으로 보기</b><p>소리 크기가 달라질 때 LED 표시도 달라지도록 간단히 시각화해 봅니다. 어떤 표현이 변화가 잘 보였나요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"quiz\" data-answer=\"3\"><div class=\"qtext\">소리 크기 센서값만으로 알아내기 어려운 것은?</div><div class=\"opts\"><div class=\"opt\">주변이 비교적 조용한지</div><div class=\"opt\">큰 소리가 발생했는지</div><div class=\"opt\">소리 크기가 변했는지</div><div class=\"opt\">사람이 어떤 내용의 말을 했는지</div></div><div class=\"feedback\"></div></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 교실 운영</div><p><b>확인</b> · ④</p><p><b>운영 팁</b> · 30명이 동시에 소리 내지 않게 “조용한 상태 → 교사 신호 → 짧게 말하기/한 번 박수 → 다시 조용히” 순서로 진행합니다. 필요하면 모둠별로 차례를 나눕니다.</p><p><b>활동 범위</b> · 이번 활동은 소리 크기의 측정·비교·시각화에 집중합니다.</p></div>"
    },
    {
      "key": "C",
      "title": "센서는 무엇까지 알 수 있을까?",
      "subtitle": "센서가 얻을 수 있는 정보의 범위와 한계",
      "html": "\n<div class=\"activity\"><b>센서는 무엇까지 알 수 있을까?</b><p>다음 항목을 보고 지금까지 배운 센서로 알 수 있는지 판단하고 이유를 적어 봅시다.</p><table class=\"tbl\"><tr><th>알아내고 싶은 것</th><th>가능/어려움</th><th>이유</th></tr><tr><td>주변 소리가 커졌는지</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>사람이 무슨 말을 했는지</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>기기가 기울어졌는지</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>책의 제목이 무엇인지</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>주변 밝기가 변했는지</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr></table></div>\n<p><b>센서를 선택하기 전에 가장 먼저 해야 할 질문은 무엇일까요?</b></p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 연결</div><p>소리 크기 변화 가능 / 말의 내용은 현재 배운 소리 크기 센서만으로 어려움 / 기울기 가능 / 책 제목 어려움 / 밝기 변화 가능.</p><p><b>핵심 답</b> · “내가 무엇을 알아내고 싶은가?”</p><p><b>다음 주제 연결</b> · 센서를 먼저 고르고 문제를 끼워 맞추는 것과 필요한 정보를 먼저 생각하고 센서를 고르는 것을 비교합니다.</p></div>"
    },
    {
      "key": "D",
      "title": "센서값을 그대로 믿어도 될까?",
      "subtitle": "측정값의 변동과 해석",
      "html": "\n<p>센서값은 현실 세계를 <b>측정하여 얻은 데이터</b>입니다. 위치, 주변 환경, 측정 시점, 센서의 방식, 사람이나 다른 장치의 영향 때문에 같은 상태에서도 값이 조금 달라질 수 있습니다.</p>\n<div class=\"activity\"><b>예상과 다른 값이 나왔다!</b><p>어제와 같은 위치에서 측정했는데 값이 예상과 다릅니다. 바로 “센서 고장”이라고 결론 내리기 전에 확인할 것 두 가지를 적어 보세요.</p><p>① <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>② <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n<div class=\"activity\"><b>한 번의 값은 영원한 값?</b><p>한 번 측정한 값이 38이었다고 해서 “앞으로 이곳은 언제나 38이다”라고 말할 수 있을까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"quiz\" data-answer=\"2\"><div class=\"qtext\">센서값을 이용할 때 가장 적절한 태도는?</div><div class=\"opts\"><div class=\"opt\">한 번 측정한 값을 모든 상황의 정답으로 사용한다.</div><div class=\"opt\">센서값은 항상 완벽하므로 확인할 필요가 없다.</div><div class=\"opt\">여러 번 측정하고 환경과 목적을 고려해 값을 해석한다.</div><div class=\"opt\">값이 조금만 달라도 센서를 사용하지 않는다.</div></div><div class=\"feedback\"></div></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 핵심 문장</div><p><b>확인할 것</b> · 같은 조건에서 다시 측정 / 위치·주변 환경 확인 / 연결 상태 / 다른 기기와 비교 등 합리적인 방법 인정.</p><p><b>한 번의 값</b> · 언제나 같다고 말할 수 없습니다. 측정 조건이 달라질 수 있습니다.</p><p><b>확인</b> · ③</p><p><b>핵심 문장</b> · “센서값은 현실을 측정한 데이터이지 현실 그 자체는 아니다.”</p></div>"
    }
  ],
  "extension": false
});

LESSONS.push({
  "id": "h08",
  "area": "phys",
  "no": "08",
  "title": "목적에 맞는 시스템 구상하기",
  "subtitle": "문제의 목적에서 출발해 필요한 정보와 구성요소, 작동 흐름을 연결합니다.",
  "meta": {
    "tool": "워크북+MakeCode",
    "device": "기기 또는 시뮬레이터",
    "prereq": "07",
    "concepts": "목적·구성요소선택·작동흐름"
  },
  "sections": [
    {
      "key": "A",
      "title": "좋은 설계는 어디서 시작할까?",
      "subtitle": "센서보다 목적·필요한 정보부터",
      "html": "\n<div class=\"hook\"><b>두 학생의 출발</b><br>A: “가속도 센서 써 보고 싶어. 이제 뭘 만들지?”<br>B: “물체가 어느 방향으로 기울었는지 확인하고 싶어. 그러려면 어떤 정보가 필요하지?”</div>\n<p>문제 해결을 위한 시스템을 구상할 때 어느 출발이 목적에 맞는 설계로 이어지기 쉬울까요? 이유를 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea>\n<div class=\"concept-box\"><b>설계의 기본 흐름</b> · 목적 → 필요한 정보 → 구성요소 → 처리 방식 → 결과</div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 핵심 지도</div><p><b>예시</b> · B가 더 적절합니다. 알아내고 싶은 정보와 목적을 먼저 정한 뒤 그에 맞는 센서를 선택하기 때문입니다.</p><p><b>핵심</b> · 센서는 주인공이 아니라 목적에 필요한 도구라는 관점을 잡습니다.</p></div>"
    },
    {
      "key": "B",
      "title": "정보와 센서를 구분하기",
      "subtitle": "필요한 정보와 구성요소를 섞지 않기",
      "html": "\n<div class=\"activity\"><b>정보인가, 구성요소인가?</b><p>다음 낱말을 ‘알아내고 싶은 정보’와 ‘정보를 얻는 구성요소’로 나누어 적어 봅시다.</p><div class=\"word-bank\">밝기　빛 센서　움직임　가속도 센서　소리 크기　소리 센서　온도　온도 센서</div><p>알아내고 싶은 정보</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea><p>구성요소</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>한 문장 구분</b><p>“가속도 센서”와 “구조물이 어느 방향으로 기울어졌는지에 대한 정보”는 어떻게 다른가요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 정답 · 발문</div><p><b>정보</b> · 밝기, 움직임, 소리 크기, 온도. <b>구성요소</b> · 각 센서.</p><p><b>구분</b> · 센서는 정보를 얻기 위한 장치이고, 기울어진 방향은 실제로 알아내고 싶은 정보입니다.</p><p><b>발문</b> · 학생이 센서 이름을 바로 적으면 “그 센서가 무엇을 알려 줄 건데?”라고 되묻습니다.</p></div>"
    },
    {
      "key": "C",
      "title": "센서 선택 탐정",
      "subtitle": "엉뚱한 설계를 찾아 이유와 함께 수정",
      "html": "\n<div class=\"activity\"><b>설계 탐정 ①</b><p>운동 도구가 움직였는지 확인하려는데 소리 센서를 선택했습니다. 목적과 구성요소의 연결에서 무엇을 다시 생각해야 할까요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>설계 탐정 ②</b><p>악기 연주 중 소리 크기의 변화를 관찰하려고 합니다.</p><p>알아낼 정보: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>적절한 센서: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>결과를 사용자가 알아보기 쉽게 보여 주는 방법 한 가지: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>선택 이유</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 예시 답안 · 인정 범위</div><p><b>탐정 ①</b> · 움직임을 알아내려는 목적과 소리 센서가 직접 연결되지 않습니다. 움직임·기울기를 감지하는 구성요소를 검토해야 합니다.</p><p><b>탐정 ②</b> · 소리 크기/소리 센서/숫자나 LED 시각화 등. 출력은 목적에 맞으면 여러 답을 인정합니다.</p><p><b>관찰</b> · 정보↔센서, 전달할 결과↔출력이 논리적으로 연결되는지를 봅니다.</p></div>"
    },
    {
      "key": "D",
      "title": "엉터리 시스템 고치기",
      "subtitle": "구성요소와 작동 과정을 구별해 흐름 수정",
      "html": "\n<div class=\"activity\"><b>엉터리 시스템 고치기</b><p>다음 설명에는 구성요소 이름과 작동 과정이 섞여 있습니다.</p><div class=\"code\">입력: 가속도 센서\n처리: LED\n출력: 기울어진 방향을 판단한다.</div><p>정보의 흐름이 드러나도록 고쳐 보세요.</p><p>입력</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea><p>처리</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea><p>출력</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 지도 포인트</div><p><b>예시</b> · 입력: 기기의 기울어진 방향 정보 / 처리: 어느 방향으로 기울어졌는지 확인 / 출력: 해당 방향을 화살표 등으로 표시.</p><p><b>중요</b> · 구성요소 이름을 나열하는 데 그치지 않고 입력→처리→출력의 정보 흐름이 드러나게 표현하도록 지도합니다.</p></div>"
    },
    {
      "key": "E",
      "title": "내 설계를 짧게 구상하고 점검하기",
      "subtitle": "목적→정보→구성요소→처리→결과를 한 번 적용",
      "html": "\n<div class=\"hook\"><b>마지막으로 한 번만 직접 구상</b> · 앞 활동에서 배운 사고 과정을 적용해 작은 측정·표현 장치를 하나 생각해 봅시다.</div>\n<div class=\"activity design-card\"><b>나의 간단 설계</b><table class=\"tbl\"><tr><th>생각할 것</th><th>내 설계</th></tr><tr><td>목적</td><td><input class=\"mini-in wide\" type=\"text\" placeholder=\"무엇을 알아보거나 보여 줄까?\"></td></tr><tr><td>필요한 정보</td><td><input class=\"mini-in wide\" type=\"text\" placeholder=\"어떤 정보가 필요할까?\"></td></tr><tr><td>사용할 구성요소</td><td><input class=\"mini-in wide\" type=\"text\" placeholder=\"어떤 센서·출력을 쓸까?\"></td></tr><tr><td>프로그램이 할 처리</td><td><input class=\"mini-in wide\" type=\"text\" placeholder=\"들어온 정보로 무엇을 할까?\"></td></tr><tr><td>결과를 나타낼 방법</td><td><input class=\"mini-in wide\" type=\"text\" placeholder=\"사용자가 결과를 어떻게 알까?\"></td></tr></table></div>\n<div class=\"activity\"><b>구현 가능성 점검</b><p>□ 필요한 정보가 분명함　□ 선택한 센서로 정보를 얻을 수 있음　□ 처리 과정을 설명할 수 있음　□ 출력 방법이 분명함　□ 배운 기능으로 구현 가능함</p><p>점검하면서 바꾼 부분이 있다면 이유와 함께 짧게 적어 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 교사용 운영 · 지원 질문</div><p><b>체크 개수로 점수화하지 않습니다.</b> 구상→점검→수정 과정을 경험하는 것이 목적입니다.</p><p><b>막힌 학생에게</b> · “무엇을 알아내고 싶지?” → “그 정보는 어떤 센서가 얻을 수 있지?” → “그 정보로 프로그램이 무엇을 해야 하지?” → “사용자는 결과를 어떻게 알지?” 순으로 질문합니다.</p><p><b>지원 범위</b> · 학생의 생각을 구체화하는 질문까지만 하고 센서·조건·반응을 대신 정해 주지는 않습니다.</p></div>"
    }
  ],
  "extension": false
});

LESSONS.push({
  "id": "h09",
  "area": "phys",
  "no": "09",
  "title": "구상을 프로그램으로 만들고 개선하기",
  "subtitle": "설계 문장을 블록으로 옮기고 테스트·디버깅·개선까지 경험합니다.",
  "meta": {
    "tool": "MakeCode",
    "device": "기기 또는 시뮬레이터",
    "prereq": "08",
    "concepts": "구상→구현·테스트·디버깅"
  },
  "sections": [
    {
      "key": "A",
      "title": "구상한 문장을 블록 기능으로 바꾸기",
      "subtitle": "문장 속 입력·처리·출력 기능 찾기",
      "html": "\n<p>구상 문장 속에는 프로그램에 필요한 기능이 숨어 있습니다.</p>\n<div class=\"activity\"><b>문장을 기능으로 나누기</b><p>“A 버튼을 누르면 현재 기울어진 방향을 확인하여 방향에 맞는 화살표를 표시한다.”</p><table class=\"tbl\"><tr><th>구상 내용</th><th>필요한 기능</th></tr><tr><td>A 버튼을 누르면</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>기울어진 방향 확인</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>방향에 맞게 구분</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr><tr><td>화살표 표시</td><td><input class=\"mini-in\" type=\"text\" placeholder=\"\"></td></tr></table></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안</div><p>A 버튼 → 입력 이벤트 / 기울어진 방향 → 가속도 센서 입력 / 방향 구분 → 조건·상태 판단 / 화살표 → LED 출력.</p><p><b>지도</b> · 완성 블록을 바로 보여 주기보다 “구상 문장 안에 필요한 기능이 이미 들어 있다”는 것을 발견하게 합니다.</p></div>"
    },
    {
      "key": "B",
      "title": "한꺼번에 만들지 않고 나누어 확인하기",
      "subtitle": "작은 기능부터 구현하고 확장",
      "html": "\n<p>복잡한 프로그램을 한 번에 만들면 문제가 생겼을 때 원인을 찾기 어렵습니다. 작은 기능부터 만들어 확인하고 다음 기능을 붙이면 어디까지 정상인지 알기 쉽습니다.</p>\n<div class=\"activity\"><b>구현 순서 정하기</b><p>버튼 입력 / 센서값 읽기 / 조건 판단 / 결과 표시를 어떤 순서로 만들고 확인하면 좋을지 적어 보세요.</p><p>① <input class=\"mini-in\" type=\"text\" placeholder=\"\">　② <input class=\"mini-in\" type=\"text\" placeholder=\"\">　③ <input class=\"mini-in\" type=\"text\" placeholder=\"\">　④ <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>그 순서로 정한 이유</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 인정 범위 · 수업 발문</div><p>절대적인 하나의 순서만 정답으로 보지 않습니다. 작은 기능부터 실행해 보며 확장한다는 생각이 있으면 적절합니다.</p><p><b>권장 흐름</b> · 입력 → 센서값 확인 → 처리 → 출력.</p><p><b>발문</b> · “코드를 많이 만드는 것과 어디까지 제대로 되는지 알고 만드는 것 중 디버깅에는 무엇이 더 도움이 될까?”</p></div>"
    },
    {
      "key": "C",
      "title": "예상하고 실행한 뒤 오류 위치 찾기",
      "subtitle": "경계값 테스트와 디버깅",
      "html": "\n<div class=\"concept-box\"><b>테스트</b> · 실행 전에 어떤 결과가 나와야 하는지 예상하면 실제 결과와 비교할 기준이 생깁니다.</div>\n<div class=\"activity\"><b>조건 테스트 계획</b><p>값 10을 기준으로 두 상태를 구분하는 프로그램이라면 어떤 세 값을 시험해 보면 좋을까요?</p><p><input class=\"mini-in\" type=\"text\" placeholder=\"\"> / <input class=\"mini-in\" type=\"text\" placeholder=\"\"> / <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>선택한 이유</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>오류 탐정</b><p>① 버튼을 눌러도 아무 반응이 없다 → 먼저 확인할 곳</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea><p>② 센서값은 보이는데 조건 결과가 반대로 나온다 → 먼저 확인할 곳</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea><p>③ 시뮬레이터는 정상인데 실제 기기만 실행되지 않는다 → 먼저 확인할 곳</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 모범답안 · 디버깅 질문</div><p><b>테스트</b> · 9/10/11처럼 기준 바로 아래·같음·위의 값을 권장.</p><p><b>오류 ①</b> 이벤트 블록과 블록 연결 상태. <b>②</b> 비교 기호·기준값·참/거짓 위치. <b>③</b> USB 연결·다운로드·전송·실제 기기.</p><p><b>교사가 대신 고치지 말고</b> · “어디까지는 제대로 돼?” → “처음 예상과 달라지는 지점은?” → “그러면 무엇을 먼저 확인할까?” 순으로 묻습니다.</p></div>"
    },
    {
      "key": "D",
      "title": "작은 통합 프로젝트 완성하기",
      "subtitle": "이벤트·센서·변수·조건·출력을 새 구조로 결합",
      "html": "\n<div class=\"hook\"><b>통합 프로젝트 · 빛 비교 측정기</b><br>첫 장소의 밝기를 저장하고, 다른 장소에서 다시 측정해 두 값을 비교하는 도구를 만듭니다. 자동으로 무언가를 켜거나 끄는 장치가 아니라 <b>두 측정값을 비교해 보는 도구</b>입니다.</div>\n<div class=\"activity\"><b>기능</b><ul class=\"clean\"><li>A 버튼: 현재 밝기값을 기준 변수에 저장</li><li>B 버튼: 현재 밝기를 다시 읽어 저장된 값과 비교</li><li>현재 값이 더 크면 ↑, 더 작으면 ↓, 같거나 비슷하면 자신이 정한 표시</li></ul><p>필요한 기능 중 하나를 골라 왜 필요한지 설명해 보세요.</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>실제 장소에서 시험</b><p>기준 장소: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　기준값: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>비교 장소: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　현재값: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>프로그램 출력: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>실제 관찰과 비교해 예상과 달랐다면 어디를 확인했나요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"activity\"><b>한 가지 개선</b><p>표시 방법, 값 확인 방법, 측정 방법 중 한 가지를 스스로 바꿔 봅니다.</p><p>바꾼 부분</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea><p>바꾼 이유</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n<div class=\"submit-note\">📤 <b>통합 실습 제출</b> · 선생님이 안내하면 완성한 .hex 파일을 Google Classroom에 제출합니다.</div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 기본 작동 · 지원 질문</div><p><b>기본 작동</b> · A에서 현재 밝기를 변수에 저장, B에서 새 밝기를 읽어 기준 변수와 비교한 뒤 결과를 표시합니다. 학생에게 완성 블록 전체를 먼저 보여 주지 않습니다.</p><p><b>지원</b> · “A에서 무엇을 기억해야 하지?” → “기억하려면?” → “B에서는 무엇과 무엇을 비교하지?” → “결과를 어떻게 알릴까?”</p></div>"
    },
    {
      "key": "E",
      "title": "실행하고 고쳐 다시 실행하기",
      "subtitle": "디버깅을 정상적인 제작 과정으로 경험",
      "html": "\n<div class=\"concept-box\"><b>프로그램은 한 번에 완성되지 않습니다.</b><br>구상 → 구현 → 예상 → 실행 → 비교 → 원인 찾기 → 수정 → 다시 실행의 과정은 ‘실패’가 아니라 프로그램을 완성해 가는 과정입니다.</div>\n<div class=\"activity\"><b>내가 실제로 고친 한 가지</b><p>통합 프로젝트에서 처음 예상과 달랐던 부분 또는 더 좋게 바꾼 부분을 하나 적어 보세요.</p><textarea class=\"write-area\" rows=\"3\" placeholder=\"여기에 적어 보세요.\"></textarea><p>다시 실행했을 때 무엇이 달라졌나요?</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 지도 포인트</div><p>디버깅은 프로그램을 완성해 가는 정상적인 문제 해결 과정으로 충분히 경험하게 합니다.</p><p><b>관찰</b> · 학생이 막히자마자 전체 코드를 지우는지, 아니면 정상 작동 구간과 문제 구간을 나누어 확인하는지 봅니다.</p></div>"
    }
  ],
  "extension": false
});


LESSONS.push({
  "id": "h10",
  "area": "phys",
  "no": "10",
  "title": "더 넓게 활용하기",
  "subtitle": "소리 출력과 무선 통신으로 마이크로비트의 활용을 넓혀 봅니다.",
  "meta": {
    "tool": "MakeCode",
    "device": "마이크로비트 V2 / 기기 2대 권장",
    "prereq": "09",
    "concepts": "소리출력·무선통신"
  },
  "sections": [
    {
      "key": "A",
      "title": "화면 말고 소리로 표현하기",
      "subtitle": "스피커를 출력 장치로 활용",
      "html": "\n<p>마이크로비트 V2에서는 스피커를 이용해 소리를 출력할 수 있습니다. 같은 정보라도 LED로 보이게 하거나 소리로 들리게 하는 등 출력 방식을 다르게 선택할 수 있습니다.</p>\n<div class=\"activity\"><b>신호음 설계</b><p>서로 다른 두 상태를 서로 다른 소리로 표현해 친구가 화면을 보지 않고 구별할 수 있는지 시험합니다.</p><p>상태 1: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　소리 특징: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>상태 2: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　소리 특징: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>친구 테스트 결과</p><textarea class=\"write-area\" rows=\"2\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 활동 포인트</div><p>고정 답 없음. 두 소리가 실제로 구별되고 학생이 왜 그 표현을 골랐는지 설명하면 됩니다.</p><p>출력 방식은 목적·사용 환경에 따라 시각·청각 중 달라질 수 있다는 점을 연결합니다.</p></div>"
    },
    {
      "key": "B",
      "title": "두 마이크로비트가 통신하려면?",
      "subtitle": "무선 그룹과 송신·수신",
      "html": "\n<p>마이크로비트끼리는 무선으로 정보를 주고받을 수 있습니다. 한 기기가 정보를 <b>보내고</b>, 다른 기기가 정보를 <b>받습니다</b>. 서로 통신하려면 같은 무선 그룹을 사용하도록 설정합니다.</p>\n<div class=\"activity\"><b>2인 1조 첫 통신</b><p>공통: 같은 무선 그룹 설정<br>송신 기기: A 버튼을 누르면 숫자 또는 짧은 신호 보내기<br>수신 기기: 신호를 받으면 LED에 표시</p><p>우리 조 그룹 번호: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>보낸 정보: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　받은 결과: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p></div>\n<div class=\"trouble-card\"><b>다른 조의 신호가 섞인다면?</b> 우리 조의 그룹 번호가 다른 조와 겹치지 않는지 먼저 확인합니다.</div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 교실 운영 팁</div><p>2인 1조 권장. 조마다 그룹 번호를 다르게 배정하면 신호 혼선을 줄일 수 있습니다. 처음에는 한 명 송신·한 명 수신으로 역할을 고정하고, 성공 후 역할을 바꿉니다.</p><p>기기가 부족하면 시뮬레이터 또는 교사 시범으로 통신의 송신·수신 개념을 확인합니다.</p></div>"
    },
    {
      "key": "C",
      "title": "두 기기 협력 미션",
      "subtitle": "무선으로 상태를 보내고 구별해 표시",
      "html": "\n<div class=\"hook\"><b>협력 미션 · 원격 상태 전달기</b> · 한 기기에서 두 가지 상태 중 하나를 선택해 보내고, 다른 기기가 받은 내용을 구별해 표시합니다.</div>\n<div class=\"activity\"><p>보낼 정보 1: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　받았을 때 출력: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>보낼 정보 2: <input class=\"mini-in\" type=\"text\" placeholder=\"\">　받았을 때 출력: <input class=\"mini-in\" type=\"text\" placeholder=\"\"></p><p>두 기기를 떨어뜨려 보며 통신 결과를 관찰합니다.</p><p>무선으로 연결되면 어떤 새로운 시스템을 만들 수 있을까요?</p><textarea class=\"write-area\" rows=\"3\" placeholder=\"여기에 적어 보세요.\"></textarea></div>\n",
      "teacher": "<div class=\"teacher-inline\"><div class=\"teacher-inline-title\">🧑‍🏫 확장 수업 포인트</div><p>점수화보다 “기기 두 대가 하나의 시스템처럼 협력한다”는 가능성을 경험하는 마무리 활동에 초점을 둡니다.</p><p>통신이 되지 않으면 코드 전체보다 먼저 두 기기의 그룹 설정과 송신·수신 역할을 확인하게 합니다.</p></div>"
    }
  ],
  "extension": true
});

