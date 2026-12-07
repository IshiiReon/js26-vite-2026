// jsx を返す関数はコンポーネントって言う
// props コンポーネントの引数
export function SampleButton({ text }: { text: string }) {
  return <button onClick={() => alert("クリックされた")}>{text}</button>
}
