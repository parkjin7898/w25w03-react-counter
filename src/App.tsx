import './App.css'
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  // useState() : 리액트에서 제공하는 함수
      // 배열을 반환한다.
      // 거기서 첫번째 것을 count에다가 넣고,
      // 두번째 것을 setCount에다가 넣는다.
      // -> destructuring 문법
      // 0을 넣어준 이유는 count의 초기값을 숫자 0으로 하겠다는 뜻.
      // setCount는 그 숫자를 지정하는것이다.

  return (
    <>
      <h1>카운터 {count}</h1>
      <button onClick = {() => {
          setCount(prev => prev + 1)
          // setCount(count + 1)
          // count가 0일때 +1을 해줘서 1이 되는거지.
          // 근데 이게 5번 실행이 되도 count는 여전히 0이기 때문에 1이 된다.

          // 그래서 함수형 업데이트를 해줘야한다.
          // 함수형 업데이트 : 이전 상태를 참조해서 새로운 상태를 만드는 것
          // setCount( (prev) => prev + 1 )
          // prev는 이전 상태를 의미한다.
          // 그래서 이걸 5번 실행시키면 5가 된다.
          
          // 함수형 업데이트를 사용하면 여러번 실행해도
          // 이전 상태를 참조하기 때문에 원하는 결과를 얻을 수 있다.

          // 상태가 변경되면 관련있는 부분을 다시 렌더링 해준다.
        }}
      >
        증가
      </button>
      {/* onClick은 딱 클릭이 된 그 시간에 함수가 실행이 된다. */}
      {/* HTML문법이 이렇게 되어있는데 return문 밖은 JavaScript잖아?
      근데 HTML안에서 밖에 있는 add()를 실행시켜야돼.
      그래서 중괄호를 열어서 JavaScript를 쓰겠다고 알려준다. */}
    </>
  )
}

export default App
