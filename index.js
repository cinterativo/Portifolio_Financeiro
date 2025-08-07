/** /////////////////////////// */
const userFormData= new Object();
const accountKey= new Object();
/** ////////////////////////// */


function selectRevenuesExpenses(targetForm, target){
    target.id=== 'selectRevenue'?
    target.nextElementSibling.value="" : target.previousElementSibling.value="";

    const inputDate= targetForm.querySelector('input[type="date"]');
   
    const account= document.querySelector('select[id="account"]');
    const classList= target[target.selectedIndex].classList;
    account.lastElementChild.setAttribute('class', classList[0] );
    account.lastElementChild.value= classList[1];
    selectOptgroupAccount(account,`optGroup[class=${classList[0]}]`);

    targetForm.querySelector('input[id="description"]')
    .setAttribute('placeholder', `${target.value}`);

    document.querySelector('input[id="currency"]')
    .setAttribute('class', target.className);

    targetForm.lastElementChild.lastElementChild.disabled= true;
    inputDate.disabled= false;
};/** ///////////////////////////////////////////////////////////////////// */


document.querySelectorAll('div[id="menu"] select')
    .forEach((event)=> {event.addEventListener('change',(e)=>{
        selectRevenuesExpenses(e.target.parentNode.parentNode, e.target)
    })/** //////////////////////////////////////////////////////////// */
});/** /////////////////////////////////////////////////////////////// */


document.querySelector('input[type="date"]').addEventListener("change", (e)=> {
    clearNodeElements(e.target);
    checkValidity('select[id="account"', !e.target.checkValidity());
    if(!e.target.value) return;  
    accountKey[0]= new Date(e.target.value).toISOString().substring(0,7).replace(/[^\d]/gi, '');
    userFormData[e.target.id]= e.target.value.toLocaleString('pt-br').split('-').reverse().join('/');
});/** /////////////////////////////////////////////////////////////////////////////////////////// */


function onAccountSelect(target){
    const descriptionInput= document.querySelector('input[id="description"]');
    descriptionInput.disabled= true;
    if(target.value=== "addNewOption")
        return parentNodeHiddenAttribute(target, target.nextElementSibling);
    clearNodeElements(target);   
    checkValidity('input[id="description"]', !target.checkValidity());
    userFormData['origin']= target[target.selectedIndex].parentNode.label;
    userFormData[target.id]= target[target.selectedIndex].textContent;
};/** //////////////////////////////////////////////////////////////////// */
document.querySelector('select[id="account"')
.addEventListener("change", (e)=> onAccountSelect(e.target) );
/** /////////////////////////////////////////////////////// */


function onInputNewOption(target){
    target.value= firstLetterUperCase(target);
    target.parentNode.lastElementChild.disabled= 
    target.value.length < target.minLength
}/** //////////////////////////////////////// */
document.querySelector('input[id="newOption"]')
.addEventListener("focusout", (e)=> onInputNewOption(e.target));
/** /////////////////////////////////////////////////////// */


function onInputDescription(target){   
    const words= firstLetterUperCase(target);
    target.value= `${target.placeholder} ${words.trim()}`;
    clearNodeElements(target);    
    const validity= target.value.length < target.placeholder.length;
    checkValidity('input[id="currency"]', validity);
    userFormData[target.id]= target.value;
};/** /////////////////////////////////////////////////////////// */
document.querySelector('input[id="description"]')
.addEventListener("focusout", (e)=> onInputDescription(e.target));
/** ///////////////////////////////////////////////////////// */


function onChangeInputCurrency(target){   
    const value= target.value.replace(/[^\d]/gi, ''); 
    target.value= currencyFormat(value);
    userFormData['cashIn']= currencyFormat(value * (target.className=== 'cashIn'));
    userFormData['cashOut']= currencyFormat(value * (target.className=== 'cashOut'));    
};/**  /////////////////////////////////////////////////////////////////////////// */
document.querySelector('input[id="currency"]').addEventListener("focusout", (e)=> {
    onChangeInputCurrency(e.target);
    checkValidity('input[id="confirmInput"]', !e.target.checkValidity());
});/** /////////////////////////////////////////////////////////////////////////// */


document.querySelectorAll('input[type="text"]').forEach((input) =>{
    input.addEventListener("input", (e)=> {
        const regex= new RegExp(e.target.pattern, "g");
        !e.target.value.match(regex)?
        e.target.value= e.target.value.slice(0, -1):
        e.target.value= e.target.value.match(regex);   
    })/** /////////////////////////////////////////////////////// */
});/** ////////////////////////////////////////////////////////// */


function onCancelNewOption(target){
    target.previousElementSibling.value= "";
    target.nextElementSibling.setAttribute('disabled', 'disabled');  
    parentNodeHiddenAttribute(target.parentNode, target.parentNode.previousElementSibling);  
};/** ////////////////////////////////////////////////////////////////////////////////// */


function onAddNewOption(target){
    const parentNode= target.parentNode;
    const select= parentNode.previousElementSibling;
    const accountKey= select.lastElementChild.className;
    const textContent= parentNode.querySelector('input[type="text"]').value.trim();
    target.disabled= true;
    addNewSelectOption(select, accountKey, textContent, ""); 
    addAccountSheetLocalStorage(accountKey, textContent);
    onCancelNewOption(target.previousElementSibling);
    parentNodeHiddenAttribute(parentNode, parentNode.previousElementSibling);
};/** ////////////////////////////////////////////////////////////////////////// */


function onCancelInput(target){
    target.nextElementSibling.setAttribute('disabled', 'disabled');
    document.querySelectorAll('div[id="menu"] select').forEach((select)=> select.value= "");
    Array.from(document.querySelectorAll(':required')).forEach((element)=>{ 
        element.value= "";
        element.disabled= true;
    });/** ////////////////////////////////////////////////////////////////////////////// */    
};/** /////////////////////////////////////////////////////////////////////////////////// */


function onConfirmInput(target){
    try{
    addAccountBookLocalStorage(accountKey[0], userFormData);
    window.location.reload();
    onCancelInput(target.previousElementSibling);
    target.disabled= true;
    divMmessageError("Registro salvo com sucesso", true)
    }catch (error){divMmessageError(`onConfirmInput - ${error}`, false)}
};/** /////////////////////////////////////////////////////////////// */


function onDeleteTableRow(target){
    try{
        const table= document.querySelector('table');
        const tr= table.querySelector('tbody tr[class="deleteRows"]'),
        key= tr.cells[0].textContent, keyIndex=tr.cells[1].textContent;
        
        deleteAccountFromAccountBook(key, keyIndex);
        
        table.querySelector('tbody').removeChild(tr);
        target.setAttribute("disabled", "disabled"); 
        divMmessageError("Registro excluído com sucesso", true)
    }catch (error){divMmessageError(`onDeleteTableRow - ${error}`, false)}   
};/** ///////////////////////////////////////////////////////////////// */


async function onPrintAccount(target){
    try{
        const table= document.querySelector('table');
        const elementPrinter= document.getElementById(target.className);
        if(!elementPrinter) return;

        Array.from(elementPrinter.parentNode.children).forEach((child)=>{
            child.id== elementPrinter.id ?
            child.style.display= "" : child.style.display= "none";
        })
              
        window.addEventListener("afterprint",() => {
            Array.from(elementPrinter.parentNode.children)
            .forEach((child)=> child.style.display= "");

            removeTrClassName(table);
            removeFilterTable(table.querySelector('tbody'));  
            table.querySelector('thead select').selectedIndex= 0;
            target.removeAttribute("class");  
            document.getElementById('printMessage').setAttribute("disabled", "disabled")
        }); 
        window.print();        
    }catch (error){divMmessageError(`onPrintAccount - ${error}`, false)};
};/** /////////////////////////////////////////////////////////////////////////////// */


const clickButton= new Object();
clickButton['cancelNewAccount']= (target)=> onCancelNewOption(target);
clickButton['addNewAccount']= (target)=> onAddNewOption(target);
clickButton["cancelInput"]= (target)=> onCancelInput(target);
clickButton['confirmInput']= (target)=> onConfirmInput(target);
clickButton['delete']= (target)=> onDeleteTableRow(target);
clickButton['printMessage']= (target)=> onPrintAccount(target);
clickButton['printTable']= (target)=> onPrintAccount(target);          
/** ////////////////////////////////////////////////////////////// */
document.querySelectorAll('input[type="button"]').forEach((input) =>{ 
    input.addEventListener("click", (e)=> {
        e.preventDefault();
        clickButton[e.target.id](e.target);
    });/** /////////////////////////////////////////////////////// */
});/** /////////////////////////////////////////////////////////// */


function omDivDeleteRows(target){
    target.parentNode.firstElementChild.setAttribute("disabled", "disabled");
    target.nextElementSibling.removeAttribute('class');
}/** ///////////////////////////////////////////////////////////////////// */
function onDivFilterRows(target){
    target.parentNode.firstElementChild.removeAttribute("disabled");
    target.previousElementSibling.removeAttribute('class');
}/** //////////////////////////////////////////////////////////// */
document.querySelectorAll('table > thead > tr > th > div div')
    .forEach((event)=> {event.addEventListener('click', (e)=> {       
        e.target.classList.toggle(e.target.id);
        e.target.closest('table').setAttribute("class", e.target.className); 
        e.target.parentNode.lastElementChild.selectedIndex= 0;  

        e.target.id== "deleteRows"?
        omDivDeleteRows(e.target): onDivFilterRows(e.target);
                
        removeTrClassName(e.target.closest('table'));
        removeFilterTable(e.target.closest('table').children[1]);
        document.getElementById("delete").setAttribute("disabled", "disabled")   
    })/** ///////////////////////////////////////////////////////////////// */ 
});/** //////////////////////////////////////////////////////////////////// */


function onChangeSelectReport(thead, target, maxOfRange, minOfRange){
    removeTrClassName(thead.parentNode);
    maxOfRange= Number(target.value) + 1;
    target[target.selectedIndex].nextElementSibling ?
    minOfRange= target[target.selectedIndex].nextElementSibling.value : 
    minOfRange= `${target.value.slice(0,4)}00`;

    displayRangeOfTable(thead.nextElementSibling, maxOfRange, Number(minOfRange))
    const tfootCells= getTfootCellsByClassName(thead.parentNode.lastElementChild);
    const filterValues= getValuesFromFilterTable(thead.nextElementSibling, tfootCells);
    
    tfootTotalization(filterValues, thead.parentNode.lastElementChild);
    thead.parentNode.setAttribute("class", target.id); 
    
    target.parentNode.firstElementChild.removeAttribute("disabled");
};/** ////////////////////////////////////////////////////////////////////////////// */


document.querySelector('table > thead > tr > th > div > select')
    .addEventListener("change", (e)=> {    
    onChangeSelectReport(e.target.closest('THEAD'), e.target)
});/** /////////////////////////////////////////////////// */


function addFilterToTbodyTable(tbody, target, cellIndex, tfootCellsClassName){
    target.parentNode.setAttribute("class", tbody.parentNode.className);

    tfootCellsClassName= tbody.nextElementSibling.querySelectorAll('tr th');
    cellIndex= target.cellIndex;

    displayFilterTable(tbody, cellIndex, target.textContent);
    
    const tfootCells= getTfootCellsByClassName(tfootCellsClassName);  
    const filterValues= getValuesFromFilterTable(tbody, tfootCells);
    tfootTotalization(filterValues, tbody.nextElementSibling);
};/** ////////////////////////////////////////////////////////////////////// */


function setTrClassAttribute(tbody, target){   
    if(!tbody.parentNode.className) return;
    removeTrClassName(tbody.parentNode);

    const minOfDate= document.querySelector('input[type="date"]')
    .getAttribute("min").substring(0,7).replace(/[^\d]/gi, '');  
     
    if(target.parentNode.children[0].textContent >= minOfDate)    
        target.parentNode.setAttribute('class', tbody.parentNode.className);
    document.getElementById("delete").removeAttribute('disabled');
};/** //////////////////////////////////////////////////////////////////////////////// */


document.querySelector('table tbody').addEventListener("click", (e)=> {
    e.currentTarget.parentNode.className=== "filterRows"?    
    addFilterToTbodyTable(e.currentTarget, e.target):
    setTrClassAttribute(e.currentTarget, e.target);     
});/** ///////////////////////////////////////////////////////////// */


window.addEventListener("load", (event)=>{
    datePeriodValidation(document.querySelector('input[type="date"]'))    
});/** //////////////////////////////////////////////////////////// */


// const objectTable= new Object();
// Array.from(document.querySelectorAll('table tbody tr')).forEach((tr)=>{
//     const key= tr.cells[0].textContent
//     if(!objectTable[key]) objectTable[key]= new Object();
//     const index= Object.values(objectTable[key]).length || 0;
//     const arr= new Array()
//     Array.from(tr.querySelectorAll('td:not(:first-child')).forEach((td)=> arr.push(td.textContent))
//     objectTable[key][index]= new Object();
//     Object.assign(objectTable[key][index], arr);
// })

// localStorage.setItem('accountBook', JSON.stringify(objectTable)); 

// console.log(document.querySelector('input[type="button"][id="delete"]')) 
// localStorage.removeItem("accountBook")