import { useState } from "react"

const Formulario = () => {
    const [peso, setPeso] = useState('')
    const [altura, setAltura] = useState('')

    const calculaIMC = () => {
        let p = parseFloat(String(peso).replace(',', '.'))
        let h = parseFloat(String(altura).replace(',', '.'))

        if (Number.isNaN(p) || Number.isNaN(h)) return null
        if (p <= 0 || h <= 0) return null

        // Conversão para metros
        if (h > 3) h = h / 100

        const imc = p / (h * h)
        let categoria = ''

        if (imc < 18.5) categoria = 'Abaixo do peso'
        else if (imc < 25) categoria = 'Peso normal'
        else if (imc < 30) categoria = 'Sobrepeso'
        else categoria = 'Obesidade'

        return { imc: imc.toFixed(2), categoria }
    }

    const resultado = calculaIMC()

    return (
        <form onSubmit={e => e.preventDefault()}>
            <input
                type="number"
                step="any"
                placeholder="Peso (kg)"
                value={peso}
                onChange={e => setPeso(e.target.value)}
            />
            <input
                type="number"
                step="any"
                placeholder="Altura (m ou cm)"
                value={altura}
                onChange={e => setAltura(e.target.value)}
            />
            {resultado && (
                <div>
                    <p>IMC: {resultado.imc}</p>
                    <p>{resultado.categoria}</p>
                </div>
            )}
        </form>
    )
}

export default Formulario