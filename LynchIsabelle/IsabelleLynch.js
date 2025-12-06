// JavaScript Document - Isabelle Lynch T00264026 - 04/12/2025
"use strict";
//page name
let page = document.body.dataset.page;

//arrays used across pages
const letters = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
    "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
    "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
    "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];
const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];     
           
//extras used across multiple pages
let welcomeMessage = document.querySelector('nav h1');
let logoutButton = document.getElementById('logout');
let popupButton = document.getElementById("popupButton");
let popupMessage = document.getElementById("popupMessage");
let popup = document.getElementById("popup");
let popupTitle = document.getElementById("popupTitle");

//local storage items
let transactionArray = localStorage.getItem('transactionsStore') ? JSON.parse(localStorage.getItem('transactionsStore')) : [];
let incomeVal = JSON.parse(localStorage.getItem('income'));
let expVal = JSON.parse(localStorage.getItem('expenditure'));
let balance = JSON.parse(localStorage.getItem('balance'));
let users = localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')) : [];

//used for login and new user pages to move onto the index page
function openIndexPage(){
    window.close();
    window.open('IsabelleLynchTransactionsProject.html');
    localStorage.setItem('transactionsStore', []);
    localStorage.setItem('balance', 0);
    localStorage.setItem('income', 0);
    localStorage.setItem('expenditure', 0);
}


//functions that have been used on more than one page
function setTimer(){
    let remaining = 600;
    let countdown = document.getElementById("countdown");
    let basicTimer = setInterval(() => {
        remaining--;
        let mins = Math.floor(remaining / 60);
        let secs = remaining % 60;
        if(secs.toString().length <= 1){
            secs = "0" + secs.toString();
        }
        countdown.innerHTML =
            `<p>Session expires in: ${mins}:${secs}</p>`;

        if (remaining <= 0) {
            clearInterval(basicTimer);
            showPopup("You are about to be logged out", "Please close this window within <b>5</b> seconds to stay logged in.");
            let remains = 5;
            let logoutInterval = setInterval(() => {
                remains --;
                if(remains <= 0){
                    popup.classList.toggle('hidden');
                    window.location.replace('login.html');
                    clearInterval(logoutInterval);
                }
                document.querySelector('b').innerHTML = `${remains}`;
            },1000);
            
            popupButton.addEventListener("click", () => {
                popup.classList.toggle('hidden');
                clearInterval(logoutInterval);
                setTimer();
            });
            
        }
    }, 1000);
}

function containsDigits(s) {
    for(let i = 0; i <= s.length; i ++){
        if(digits.includes(s[i])){
            return true;
        }
    }
    return false;
}

function onlyLetters(s){
    let letterCount = 0;
    for (let i = 0; i < s.length; i ++){
        if(letters.includes(s[i])){
            letterCount ++;
        }
    }
    if(letterCount == s.length){
        return true;
    }
    else{return false;}
}

function logout(){
    if(localStorage){
        localStorage.setItem('index', -1);
        localStorage.setItem('transactionsStore', []);
        localStorage.setItem('balance', 0);
        localStorage.setItem('income', 0);
        localStorage.setItem('expenditure', 0);
            
    }
    window.close();
    window.open('login.html');
}

function showPopup(title, message) {
    popupTitle.innerHTML = title;
    popupMessage.innerHTML = message;
    popup.classList.remove("hidden");
}

if(popupButton){
    popupButton.addEventListener("click", () => {
        popup.classList.add("hidden");
    });
}

// ----------------------------------------------------------------------------- LOGIN PAGE ------------------------------------------------------------------------
if(page === 'loginBody'){
    
    const registerButton = document.getElementById('registerNotLogin');
    const loginButton = document.getElementById('loginButton');
    
    function authenticateUser(e){
        e.preventDefault();
        if(localStorage){
            let users = localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')) : [];
            if(users.length == 0){
                let firstUserPopup = showPopup("You are our first user! ", "Please register before continuing");
                firstUserPopup.addEventListener("click", () => {
                    popup.classList.add("hidden");
                    window.location.href = 'newUser.html';
                });
                return;
                
                
            }
            let loginName = document.getElementById('loginUsername').value;
            let loginPass = document.getElementById('loginPassword').value;
            let indexValue = -1;
            users.forEach(u => {
                if(u.username == loginName && u.password == loginPass){
                    indexValue = users.indexOf(u);
                }
            });
            
            if(indexValue == -1){
                showPopup("Invalid Username and Password combination!", "Please re-enter"); 
                document.getElementById('loginUsername').value = "";
                document.getElementById('loginPassword').value = "";
            }
            else{
                let usersName = users[indexValue].name;
                localStorage.setItem('index', indexValue);
                openIndexPage();
            }
        }
    }
        
    if(loginButton){
        loginButton.addEventListener('click', authenticateUser);
        
    }
    if(registerButton){
        registerButton.addEventListener('click', (e) => {
            e.preventDefault();
            window.location.replace('newUser.html')});
    }
    
    
}

//------------------------------------------------------------------------------ NEW USER PAGE---------------------------------------------------------------------------------------------
if(page === 'newUserBody'){
    let users = localStorage.getItem('users') ? JSON.parse(localStorage.getItem('users')) : [];
    const newUserButton = document.getElementById('newUserButton');
    
    function addNewUserToStorage(name,password,username){
        if(localStorage){
            users.push({name:name, username:username, password:password});
            localStorage.setItem('users', JSON.stringify(users));
              
            let indexValue = users.length-1;
            localStorage.setItem('index', indexValue);
        } 
    }
    
    function registerNewUser(e){
        e.preventDefault();
        let name = document.getElementById('newUserName').value;
        let username = document.getElementById('newUserUsername').value;
        let password = document.getElementById('newUserPassword').value;

        //name validation
        if(name === ""){
            showPopup("Invalid!", "Name must be entered, please try again.");
            return;
        }
        if(!onlyLetters(name)){
            showPopup("Invalid!", "Name must be made up of letters only, please try again.");
            document.getElementById('newUserName').value = ""; 
            return;
        }
        
        //username validation
        if(username === ""){
            showPopup("Invalid!", "Username must be entered, please try again.");
            return;
        }
        
        if(username.length <= 6){
            showPopup("Invalid!", "Username must contain more than 6 characters, please re-enter.");
            return;
        }
        
        if(!containsDigits(username)){
            showPopup("Invalid!", "Username must contain at least one digit, please re-enter.");
            return;
        }
        
        let usernames = users.map(u => u.username);
        if (usernames.includes(username)) {
            showPopup("Invalid!", "Username already exists, please try again.");
            return;
        }
        
        let specialChars = 0;
        for(let i = 0; i < username.length; i++){
            if(!letters.includes(username[i]) && username[i] != " " && !containsDigits(username[i])){
                specialChars += 1;
            }
        }
        if(specialChars === 0){
            showPopup("Invalid!", "Username must contain at least one special character, please re-enter.");
            return;
        }
        
        //password validation
        if(password === ""){
            showPopup("Invalid!", "Password must be entered, please try again.");
            return;
        }
        
        if(password.length <= 10){
            showPopup("Invalid!", "Password must contain more than 10 characters, please re-enter.");
            return;
        }
        
        specialChars = 0;
        for(let i = 0; i < password.length; i++){
            if(!letters.includes(password[i]) && password[i] != " " && !containsDigits(password[i])){
                specialChars += 1;
            }
        }
        
        if(specialChars === 0){
            showPopup("Invalid!", "Password must contain at least one special character, please re-enter.");
            return;
        }
        
        
        if(!containsDigits(password)){
            showPopup("Invalid!", "Password must contain at least one digit, please re-enter.");
            return;
        }
        
        addNewUserToStorage(name,password,username);
        document.getElementById('newUserName').value = ""; 
        document.getElementById('newUserUsername').value = ""; 
        document.getElementById('newUserPassword').value = ""; 
        openIndexPage();
    }

    if(newUserButton){
      newUserButton.addEventListener('click', registerNewUser);
    }
}

//------------------------------------------------------------------------------ INDEX PAGE ----------------------------------------------------------------------------------------------------
if(page === 'index'){
    const transactionAmount = document.getElementById('transactionAmount');
    const typeSelected = document.getElementById('type');
    const transactionDate = document.getElementById('transactionDate');
    const identifiers = document.getElementById('identifiers');
    const filterPanel = document.querySelector(".filterPanel");
    const showFilters = document.getElementById("showFilters");   
    const graphButton = document.getElementById('graphs');
    const addTransactionButton = document.getElementById('addTransaction');
    const resetTableButton = document.getElementById('resetButton');
    const resetFilterButton = document.getElementById('resetFilterButton');
    const applyFilterButton = document.getElementById('applyFilterButton');
    let balance = parseFloat(JSON.parse(localStorage.getItem('balance')));
    let transactionsStore = localStorage.getItem("transactionsStore") ? JSON.parse(localStorage.getItem('transactionsStore')) : [];
    let table = document.querySelector('tbody');
    let rows = table.rows;
    
    setTimer();
    PageLoad();
    displayFilteredTable(transactionsStore);
    insertUpdatedAmounts();
    
    function PageLoad(){
        if(localStorage){
            if(users[JSON.parse(localStorage.getItem('index'))]){
                welcomeMessage.innerText = "Welcome to your Finance Tracker, " + users[JSON.parse(localStorage.getItem('index'))].name;
            }
            else{
                welcomeMessage.innerText = "Welcome to your Finance Tracker";
            }
        }
        if(filterPanel.classList.contains("hidden") == false){
                  filterPanel.classList.toggle("hidden");
                  showFilters.innerHTML = 'Show Filters';
        }
        resetForm(); 
    }
    function resetPage() {
        for(let i = rows.length - 1; i >= 0; i--){
            table.deleteRow(i);
        }
        localStorage.removeItem('transactionsStore');
        localStorage.setItem('transactionsStore', JSON.stringify([]));
        localStorage.setItem('balance', 0);
        localStorage.setItem('income', 0);
        localStorage.setItem('expenditure', 0);
        
        incomeVal = JSON.parse(localStorage.getItem('income'));
        expVal = JSON.parse(localStorage.getItem('expenditure'));
        balance = JSON.parse(localStorage.getItem('balance'));
        
        insertUpdatedAmounts();
        resetForm();
    }

    function resetForm(){
        typeSelected.selectedIndex = -1;
        resetRadioButtons();
        transactionAmount.value = "";
        transactionDate.value = "";
        setDefaultDate();
    }

    function setDefaultDate(){
        let today = new Date();
        let day = String(today.getDate());
        let month = String(today.getMonth() + 1);
        let year = today.getFullYear();
        
        if(day.length == 1){
            day = "0" + day;
        }
        if(month.length == 1){
            month = "0" + month;
        }
        transactionDate.value = `${year}-${month}-${day}`;
    }

    function generateRadioButtons(list){
        for(let i = 0; i < list.length; i ++){
            let br = document.createElement('br');
            let inp = document.createElement('input');
            let l = document.createElement('label');
            l.innerHTML = list[i];
            inp.setAttribute('type', 'radio');
            inp.setAttribute('value', list[i]);
            inp.setAttribute('name', 'category');
            
            if(list[i] == 'Other'){
                inp.setAttribute('id', list[i]);
                identifiers.appendChild(l);
                identifiers.appendChild(inp);
                identifiers.appendChild(br);
                
                addInputField();
            }
            
            else{
            
                identifiers.appendChild(l);
                identifiers.appendChild(inp);
                identifiers.appendChild(br);
            } 
        }
        let newInput = document.getElementById('otherCategory');
        let other = document.getElementById('Other');
        let radioButtons = document.querySelectorAll("input[name='category']");
                
        radioButtons.forEach(r => {r.addEventListener('change', () => {
        if (other.checked) {
            newInput.classList.remove('hidden');
        } 
                
        else {
            newInput.classList.add('hidden'); 
        }
        })
        });
    }

    function addInputField(){
        let newTextField = document.createElement('input');
        newTextField.setAttribute('type', 'text');
        newTextField.setAttribute('id', 'otherCategory');
        newTextField.setAttribute('class', 'hidden');
        identifiers.appendChild(newTextField);
    }
      
    function resetRadioButtons(){
        identifiers.querySelectorAll("label, input, br").forEach(e => e.remove());
    }
      
      
    function displayIncomeExpenditure(){
        const incomeLabels = ['Wages','Rental','Interest','Other'];
        const expenseLabels = ['Rent','Groceries','Entertainment','Other'];
        
        if(typeSelected.selectedIndex == 0){
            resetRadioButtons();
            generateRadioButtons(incomeLabels);
        }
        else if(typeSelected.selectedIndex == 1){
            resetRadioButtons();
            generateRadioButtons(expenseLabels);
        }
        else{
            resetRadioButtons();
        }
    }
            
    function addNewRow(e){
        e.preventDefault();
        let transactionsStore = localStorage.getItem("transactionsStore") ? JSON.parse(localStorage.getItem('transactionsStore')) : [];
        let transactionID = 0;
        transactionsStore.forEach(t => {
            if(t.id > transactionID){
                transactionID = t.id;
            }
        });
        
    
        
        let newRow = document.createElement('tr');
        
        let amount = transactionAmount.value;
        let inputDate = transactionDate.value;
        let category = "";
        
        if(!validateTypeSelected()){return;}
        let type = typeSelected.options[typeSelected.selectedIndex].text;
        let checkedCategory = document.querySelectorAll('input[type = radio][name = "category"]:checked');
        if(checkedCategory.length > 0){
            category = (checkedCategory)[0].value;
            if(category == 'Other'){
                category = document.getElementById('otherCategory').value;
                if(!isValidCategory(category)){return;}
            }
        }
        else{
            showPopup("Invalid Category!", "A Category must be chosen to continue adding a transaction");
            return;
        }
        if(!validateRadioButton()){return;}
        
        if(!validateAmount(amount)){return;}
        
        if(!calculateTotal(type, amount, 'insert')){
            resetForm();
            return;
        }
        
        if(!amount.includes(".")){
            amount += ".00";
        }
        
        transactionID += 1;
        
        if(!checkDate(inputDate)){return;}
        inputDate = formatDate(inputDate);
        
        let thisTransaction = {
          id: transactionID,
          type: type,
          category: category,
          amount: amount,
          date: inputDate
        }
        
        transactionsStore.push(thisTransaction);
        
        newRow.innerHTML = `<td>${transactionID}</td>
                            <td>${type}</td>
                            <td>${category}</td>
                            <td>&euro;${amount}</td>
                            <td>${inputDate}</td>
                            <td><a href = "#" class = 'deleteRowLink'>Delete</a></td>`;
                            
        table.appendChild(newRow);
        resetForm();
        localStorage.setItem('transactionsStore',JSON.stringify(transactionsStore));
    }
            
            
    function validateAmount(amount){
        if(amount == ""){
            showPopup("Invalid!", "An appropriate amount must be entered. Amount cannot be empty");
            return false;
        }
        for(let i = 0;i < amount.length; i ++){
            if(letters.includes(amount[i])){
                showPopup("Invalid Amount Entered!", "An appropriate amount must be entered, anything other than numbers will not be accepted");
                transactionAmount.value = "";
                return false;
            }
        }
        if(parseInt(amount) <= 0){
            showPopup("Invalid!", "An appropriate amount must be entered, any zero or negative values will not be accepted");
            transactionAmount.value = "";
            return false;
        }
        
        if(amount.substr(amount.indexOf(".")).length > 3){
            showPopup("Invalid!", "An appropriate amount must be entered, only two characters after the decimal place will be accepted");
            transactionAmount.value = "";
            return false;
        }
        
        let count = 0;
        for(let i = 0; i <= amount.length; i ++){
            if(digits.includes(amount[i]) || amount[i] == "."){
                count ++;
            }
        }
        if(count == amount.length){
            return true;
        }
        else{
            showPopup("Invalid!", "An appropriate amount must be entered, any special characters will not be accepted");
            transactionAmount.value = "";
            return false;
        }


    }

    function validateRadioButton(){
        let radioButton = document.querySelector('input[type = radio][name = "category"]:checked');
        if(radioButton == null){
            showPopup("Invalid!", "An appropriate category must be chosen before a transaction can be added.");
            return false;
        }
        return true;
    }
        
        
    function validateTypeSelected(){
        if(typeSelected.selectedIndex == -1){
            showPopup("Invalid!", "An appropriate type must be chosen before a transaction can be added.");
            return false;
        }
        return true;
    }



    function isValidCategory(category){
        if(category == ''){
            document.getElementById('otherCategory').value = "";
            return showPopup("Invalid Category Entered!", "The Category cannot be empty.");
        }
        else if(category.length < 4){
            document.getElementById('otherCategory').value = "";
            return showPopup("Invalid Category Entered!", "The Category cannot be less than 4 characters in length.");
        }
        else if(containsDigits(category)){
            document.getElementById('otherCategory').value = "";
            return showPopup("Invalid Category Entered!", "The Category cannot contain digits.");
        }
        else if(!onlyLetters(category)){
            document.getElementById('otherCategory').value = "";
            return showPopup("Invalid Category Entered!", "The Category cannot contain any characters that are not alphabetic.");
        }
        return true;
            
    }
    

    function checkDate(inputDate){
        inputDate = new Date(inputDate);
        let today = new Date();
        
        if(inputDate > today){
            showPopup("Invalid Date!", "Any date in the future cannot be entered.");
            resetForm();
            return false;
        }
        return true;
    }

    function formatDate(d){
        let day = d[d.length-2] + d[d.length-1];
        let month = months[parseInt(d.substr(5,2))-1];
        let year = d.substr(0,4);
        return `${day}/${month}/${year}`;
    }
    
    function calculateTotal(typeCode, amount, insertOrDelete){
        if(amount == 0 || amount == NaN || amount == ""){
            return false;
        }
        amount = parseFloat(amount);
        
        if(typeCode == 'Income' && insertOrDelete == 'delete'){
            if(balance - amount < 0){return false;}
        }
        if(typeCode == 'Expenditure' && insertOrDelete == 'insert'){
            if(amount > balance){
                showPopup('Incomplete Transaction', 'Transaction could not be added because it would take your balance below zero.');
                return false;
            }
            
            expVal += amount;
            balance -= amount;
            
        }
        else if(typeCode == 'Income' && insertOrDelete == 'insert'){
            incomeVal += amount;
            balance += amount;
        }
        else if(typeCode == 'Expenditure' && insertOrDelete == 'delete'){
            expVal -= amount;
            balance += amount;
        }
        else if(typeCode == 'Income' && insertOrDelete == 'delete'){
            incomeVal -= amount;
            balance -= amount;
        }
        
        localStorage.setItem('income', incomeVal);
        localStorage.setItem('expenditure', expVal);
        localStorage.setItem('balance', balance);
        insertUpdatedAmounts();
        return true;
    }
    
    function insertUpdatedAmounts(){
        let amounts = document.querySelectorAll('#statsContainer p');
        amounts[0].innerHTML = `&euro;${balance}`;
        amounts[1].innerHTML = `&euro;${incomeVal}`;
        amounts[2].innerHTML = `&euro;${expVal}`;
    }
    


    function resetFilters() {
        document.getElementById("filterType").selectedIndex = 0;
        document.getElementById("filter-category").value = "";
        document.getElementById("filter-min").value = "";
        document.getElementById("filter-max").value = "";
        displayFilteredTable(transactionsStore);
    }

  
    function displayFilteredTable(transactionsStore){
        table.innerHTML = "";
        transactionsStore.forEach(t => {
            let row = document.createElement("tr");
            row.innerHTML = `
                    <td>${t.id}</td>
                    <td>${t.type.charAt(0).toUpperCase() + t.type.slice(1)}</td>
                    <td>${t.category.charAt(0).toUpperCase() + t.category.slice(1)}</td>
                    <td>&euro;${t.amount}</td>
                    <td>${t.date}</td>
                    <td><a href="#" class="deleteRowLink">Delete</a></td>`;
            table.appendChild(row);
        }
        );
    }
        
    function applyFilters(){
        let typeChosen = document.getElementById("filterType").value;
        typeChosen = typeChosen.charAt(0).toUpperCase() + typeChosen.slice(1);
            
        let category = document.getElementById("filter-category").value;
        category = category.charAt(0).toUpperCase() + category.slice(1);
            
        let min = Number(document.getElementById("filter-min").value);
        let max = Number(document.getElementById("filter-max").value);


        let filtered = transactionsStore.filter(transactionItem => {
            if (typeChosen && transactionItem.type !== typeChosen){
                return false;
            }
            if (category && !transactionItem.category.includes(category)){ 
                return false;
            }
            if (min && transactionItem.amount < min){ 
                return false;
            }
            if (max && transactionItem.amount > max){ 
                return false;
            }
            return true;
        });
        
        displayFilteredTable(filtered);
    }

    
    function storeIncomeExpenditure(){
        if(localStorage){
            localStorage.setItem('income', incomeVal);
            localStorage.setItem('expenditure', expVal);
            localStorage.setItem('balance', balance);
        }
    }
    
    function deleteRow(e){
        if (e.target.classList.contains("deleteRowLink")) {
            e.preventDefault();
            let row = e.target.closest("tr");
            let rowItems = row.querySelectorAll('td');
            
            if(!calculateTotal(rowItems[1].innerHTML, rowItems[3].innerHTML.slice(1), 'delete')){
                showPopup("Error!","Row cannot be deleted as it would take the balance below 0!"); 
                return;
            }
            
            transactionsStore.splice(Number(rowItems[0].innerText)-1, 1);
            localStorage.setItem('transactionsStore',JSON.stringify(transactionsStore));
            row.remove();
        }
    }
    
    if(graphButton){
        graphButton.addEventListener("click", storeIncomeExpenditure);
        graphButton.addEventListener("click", () => {
            window.location.href = "graph.html";
            });

    }
    if(applyFilterButton){
        applyFilterButton.addEventListener("click", applyFilters);
    }
    
    if(addTransactionButton){
        addTransactionButton.addEventListener('click', addNewRow);   
    }
    
    if(resetTableButton){
        resetTableButton.addEventListener('click', resetPage);
    }
    
    if(typeSelected){
        typeSelected.addEventListener('change', displayIncomeExpenditure);
    }
    
    if(logoutButton){
        logoutButton.addEventListener('click', logout);
    }
    
    if(showFilters){
        showFilters.addEventListener("click", () => {
      
            filterPanel.classList.toggle("hidden");
          
            if(filterPanel.classList.contains('hidden')){
              showFilters.innerHTML = 'Show Filters';
            }
          
            else{
              showFilters.innerHTML = 'Hide Filters';
            }}
        );
    }
    
    if(resetFilterButton){
        resetFilterButton.addEventListener("click", resetFilters);
    }
    
    if(document.querySelector('tbody')){
        let table = document.querySelector('tbody');
        table.addEventListener("click", deleteRow);
    }
    


}

//------------------------------------------------------------------------------ GRAPHS PAGE -----------------------------------------------------------------------------------------------------------------
if(page === "graph"){
    let wages = 0;
    let rental = 0;
    let interest = 0;
    let otherIncome = 0;
    let rent = 0;
    let groceries = 0;
    let entertainment = 0;
    let otherExpense = 0;
    setTimer();
    calculateCategorisedIncomeExpenditure();
    
    let chartNames = ["chart1", "chart2", "chart3"];
    let labels1 = ["Income", "Expenditure"];
    let labels2 = ['Wages','Rental','Interest','Other'];
    let labels3 = ['Rent','Groceries','Entertainment','Other'];
    let labels = [labels1, labels2, labels3];
    let values1 = [incomeVal, expVal];
    let values2 = [wages, rental, interest, otherIncome];
    let values3 = [rent, groceries, entertainment, otherExpense];
    let values = [values1, values2, values3];
    
    
    function generateCharts(){
        for(let i = 0; i < chartNames.length; i++){
        let chartData = {
            labels: labels[i],
            values: values[i]    
        };
        try {
            if (!chartData || !Array.isArray(chartData.labels) || !Array.isArray(chartData.values)) {
                throw new Error("Invalid chart data format");
            }
        } catch (err) {
            console.error("Error loading chart data:", err);
            chartData = { labels: [], values: [] };
        }
        
        const barColors = ["#FFC0CB","#FF9AB3","#F4C6D4","#911342"];

        const ctx = document.getElementById(chartNames[i]).getContext("2d");
        
        new Chart(ctx, {
            type: "doughnut", 
            data: {
                labels: chartData.labels,
                datasets: [{
                    label: "Amount ",
                    data: chartData.values,
                    backgroundColor: barColors,
                    borderColor: "#fafafa",
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
        }
    }
    
    function calculateCategorisedIncomeExpenditure(){
        transactionArray.forEach(t => {
        let amount = parseFloat(t.amount);
        if(t.type == "Income"){
            
            if(t.category == "Wages"){
                wages += amount;
            }
            else if(t.category == "Rental"){
                rental += amount;
            }
            else if(t.category == "Interest"){
                interest += amount;
            }
            else{
                otherIncome += amount;
            }
        }
        else{
            if(t.category == "Groceries"){
                groceries += amount;
            }
            else if(t.category == "Rent"){
                rent += amount;
            }
            else if(t.category == "Entertainment"){
                entertainment += amount;
            }
            else{
                otherExpense += amount;
            }
        }
        });
    }
    
    if(localStorage){
        let indexValue = JSON.parse(localStorage.getItem('index'));
        if(users[indexValue] === undefined || users[indexValue].name === undefined){
          welcomeMessage.innerHTML = "Graphical Representation of Income Vs Expenditure";
        }
        else{
          welcomeMessage.innerHTML = "Graphical Representation of " + users[indexValue].name + "'s Income Vs Expenditure";
        }
        generateCharts();
    }
    if(logoutButton){
        logoutButton.addEventListener('click', logout);
    }
}
