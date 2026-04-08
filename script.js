const preloadImage = new Image()
preloadImage.src = 'images/Duda.png'


function negation() {
    alert('Então vai tomar no cu')
}

function see() {
    const element = document.getElementById('image')
    element.src = 'images/Duda.png'
    
    const botaoVoltar = document.createElement('button')
    botaoVoltar.innerText = 'Voltar'
    botaoVoltar.classList.add('button')

    const containerButton = document.getElementById('buttonContainer')
    containerButton.appendChild(botaoVoltar)
    
    botaoVoltar.onclick = function() {
        const image = document.getElementById('image')
        image.src = 'images/Moldura.png'
        botaoVoltar.style.display = 'none'
    }

    
}