document.addEventListener('DOMContentLoaded', function() {
    const btnBuscar = document.getElementById('btnBuscar');
    const inputCidade = document.getElementById('cidade');

    // Seleciona os elementos que vão mostrar os dados
    const cidadeElem = document.querySelector('.cidade');
    const tempoElem = document.querySelector('.tempo');
    const descricaoElem = document.querySelector('.descrição');
    const umidadeElem = document.querySelector('.umidade');
    const imgElem = document.querySelector('.caixa-menor img');

    btnBuscar.addEventListener('click', function() {
        const cidade = inputCidade.value.trim();
        if (cidade) {
            const apiKey = 'bed4f0f714e91b076cefc6811b59a19b'; // Sua chave da OpenWeatherMap
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${apiKey}&lang=pt_br&units=metric`;

            fetch(url)
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Cidade não encontrada!');
                    }
                    return response.json();
                })
                .then(data => {
                    // Atualiza os elementos com os dados da API
                    cidadeElem.textContent = `Tempo em ${data.name}`;
                    tempoElem.textContent = `${data.main.temp}°C`;
                    descricaoElem.textContent = data.weather[0].description;
                    umidadeElem.textContent = `Umidade: ${data.main.humidity}%`;
                    imgElem.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
                })
                .catch(error => {
                    cidadeElem.textContent = 'Cidade não encontrada!';
                    tempoElem.textContent = '---°C';
                    descricaoElem.textContent = '';
                    umidadeElem.textContent = '';
                    imgElem.src = '';
                });
        } else {
            cidadeElem.textContent = 'Digite o nome da cidade!';
            tempoElem.textContent = '---°C';
            descricaoElem.textContent = '';
            umidadeElem.textContent = '';
            imgElem.src = '';
        }
    });
});
