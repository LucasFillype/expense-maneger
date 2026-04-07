//Seleciona os elementos do formulário
const form = document.querySelector('form');
const amount = document.getElementById('amount');
const expense = document.getElementById('expense');
const category = document.getElementById('category');

//Seleciona os elementos da lista
const expenseList = document.querySelector("ul");
const expenseQuantity = document.querySelector("aside header p span");
const expensesTotal = document.querySelector("aside header h2");

amount.oninput = () => {

    // deixa apenas números serem digitados
    let value = amount.value.replace(/\D/g, '');

    //Converte o valor para centavos
    value = Number(value) / 100

    //atualiza o valor do campo de entrada com o valor formatado
    amount.value = formartCurrencyBRL(value);
}

function formartCurrencyBRL(value) {

    //Formata o valor para o formato de moeda brasileira
    value = value.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    return value;
}

form.onsubmit = (event) => {
    event.preventDefault();

    const newExpense = {
        id: new Date().getTime(),
        amount: amount.value,
        expense: expense.value,
        category_id: category.value,
        category_name: category.options[category.selectedIndex].text,
        created_at: new Date(),
    }
    expenseAdd(newExpense);
}

//Adiciona um novo item para a lista
function expenseAdd(newExpense) {
    try {
        // Cria o elemento para adicionar na lista
        const exepenseItem = document.createElement("li");
        exepenseItem.classList.add("expense");


        //Cria o ícone da categoria
        const expenseIcon = document.createElement("img");
        expenseIcon.setAttribute("src", `./img/${newExpense.category_id}.svg`);
        expenseIcon.setAttribute("alt", newExpense.category_name);

        //Cria a info do item
        const expenseInfo = document.createElement("div");
        expenseInfo.classList.add("expense-info");

        //Cria o nome da despesa
        const expenseName = document.createElement("strong");
        expenseName.textContent = newExpense.expense;

        //Cria a categoria da despesa
        const expenseCategory = document.createElement("span");
        expenseCategory.textContent = newExpense.category_name;

        //Cria o valor da despesa
        const expenseAmount = document.createElement("span");
        expenseAmount.textContent = newExpense.amount;
        expenseAmount.innerHTML = `<small>R$</small>${String(newExpense.amount).replace("R$", "")}`;
        expenseAmount.classList.add("expense-amount");


        //Cria o ícone de remover
        const removeIcon = document.createElement("img");
        removeIcon.classList.add("remove-icon");
        removeIcon.setAttribute("src", "./img/remove.svg");
        removeIcon.setAttribute("alt", "remover");

        //Cria o elemento para a quantidade da despesa



        //Adiciona o nome e a categoria na info do item
        expenseInfo.append(expenseName);
        expenseInfo.append(expenseCategory);


        //Adiciona as informações no item
        exepenseItem.append(expenseIcon);
        exepenseItem.append(expenseInfo);
        exepenseItem.append(expenseAmount);
        exepenseItem.append(removeIcon);

        //Adiciona o item na lista
        expenseList.append(exepenseItem);

        //Atualiza os totais
        updateTotals()
        //Limpa o formulário
        clearForm();
    } catch (error) {
        alert('Ocorreu um erro ao adicionar a despesa: ' + error.message);
    }

}


//Função que vai atualizar o total das despesas
function updateTotals() {
    try {
        //recupera todos os itens da lista
        const items = expenseList.children

        //O textcontent serve para substituir o conteúdo do elemento, o texto que aparece.
        expenseQuantity.textContent = `${items.length} ${items.length > 1 ? 'despesas' : 'despesa'}`

        //Variável para armazenar o total das despesas
        let total = 0;

        //Percorre (recupera) os itens da lista. 
        for (let item = 0; item < items.length; item++) {
            const itemAmount = items[item].querySelector(".expense-amount");

            //remove caracteres que não são números, pontos ou vírgulas e substitui a vírgula por ponto para facilitar a conversão para número
            let value = itemAmount.textContent
                .replace(/\./g, "")
                .replace(",", ".")
                .replace(/[^0-9.]/g, "");
            value = parseFloat(value);

            //Verifica se o valor é um número válido antes de adicionar ao total
            if (isNaN(value)) {
                return alert("Valor inválido encontrado:");

            }

            total += Number(value);
        }

        expensesTotal.textContent = total.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });


    }
    catch (error) {
        console.log(error);
        alert('Ocorreu um erro ao atualizar o total: ');
    }
}

//Função para remover um item da lista

expenseList.addEventListener("click", function (event) {
    //Ou seja, se conter esse item "remove-icon" ele vai identificar o click
    if(event.target.classList.contains("remove-icon")){
        //Obtem a li pai do elemento clicado.
        const item = event.target.closest(".expense");

        //remove o item da lista
        item.remove();
    }

    //Atualiza os totais
    updateTotals();
})

//Limpar o formulário após o envio
function clearForm() {
    amount.value = "";
    expense.value = "";
    category.value = "";

    //Coloca o foco no campo de amount para facilitar a digitação de uma nova despesa
    expense.focus();
}
