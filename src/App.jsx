import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [pontosJogador, setPontosJogador] = useState(0)
  const [pontosPc, setPontosPc] = useState(0)
  const [escolhaJogador, setEscolhaJogador] = useState('')
  const [escolhaPc, setEscolhaPc] = useState('')
  const [emojiJogador, setEmojiJogador] = useState('❓')
  const [emojiPc, setEmojiPc] = useState('❓')

  const opcoes = ['👊', '🖐️', '✌️']
  const nomes = ['Pedra', 'Papel', 'Tesoura']

  const jogar = (escolha, emoji) => {
    setEscolhaJogador(escolha)
    setEmojiJogador(emoji)

    const indexPc = Math.floor(Math.random() * 3)
    const escolhaPcAleatoria = nomes[indexPc]
    const emojiPcAleatorio = opcoes[indexPc]
    
    setEscolhaPc(escolhaPcAleatoria)
    setEmojiPc(emojiPcAleatorio)

    if (escolha === escolhaPcAleatoria) {
      return
    }

    if (
      (escolha === 'Pedra' && escolhaPcAleatoria === 'Tesoura') ||
      (escolha === 'Papel' && escolhaPcAleatoria === 'Pedra') ||
      (escolha === 'Tesoura' && escolhaPcAleatoria === 'Papel')
    ) {
      setPontosJogador(pontosJogador + 1)
    } else {
      setPontosPc(pontosPc + 1)
    }
  }

  const reiniciar = () => {
    setPontosJogador(0)
    setPontosPc(0)
    setEscolhaJogador('')
    setEscolhaPc('')
    setEmojiJogador('❓')
    setEmojiPc('❓')
  }

  return (
    <>
      <div></div>
      <h1>Jokenpô</h1>
      <div className="point">
        <h2>Você: {pontosJogador}</h2>
        <h2>PC: {pontosPc}</h2>
      </div>
      <div className='name'>
        <h3>Você: {escolhaJogador}</h3>
        <h3>PC: {escolhaPc}</h3>
      </div>
      <div className='partida'>
        <h3 className='entre'>{emojiJogador}</h3>
        <em><h1 className='entre'>VS</h1></em>
        <h3 className='entre'>{emojiPc}</h3>
      </div>
      <div className="op">
        <button className='entre' onClick={() => jogar('Pedra', '👊')}> 👊 </button>
        <button className='entre' onClick={() => jogar('Papel', '🖐️')}> 🖐️ </button>
        <button className='entre' onClick={() => jogar('Tesoura', '✌️')}> ✌️ </button>
      </div>
      <div>
        <button className='reinicia' onClick={reiniciar}>REINICIAR JOGO</button>
      </div>
    </>
  )
}

export default App