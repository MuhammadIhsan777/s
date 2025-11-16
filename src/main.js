const buttonFetchEl = document.getElementById('buttonFetch');
const resultEl = document.getElementById('result');

buttonFetchEl.addEventListener('click', async (event) => {
    const result = 'Bubur diaduk supaya <b>enak dan menyeluruh </b>.';
    resultEl.innerHTML = result;
})