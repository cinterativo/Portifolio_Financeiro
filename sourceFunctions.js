
/** /////////////////////////////////////////////////////////////// */
function datePeriodValidation(dateInput){
    const min= new Date(new Date().setMonth(new Date().getMonth()-1))
        .toISOString().substring(0,10);
    const max= new Date().toISOString().substring(0,10);
    dateInput.setAttribute("min", `${min.substring(0,7)}-01`);
    dateInput.setAttribute("max", max); 
};/** //////////////////////////////////////////////////////////// */


function firstLetterUperCase(target, arr= new Array()){
    target.value.replace(target.placeholder, "").split(' ')
    .filter(word => word.trim().length > 0)
    .forEach((word)=>{        
        arr.push(word.slice(0,1).toUpperCase() + word.slice(1).toLowerCase());
    });
    return arr.join(" ");   
};/** ///////////////////////////////////////////////////////////////////// */


function currencyFormat(value, options) {
    options = {minimumFractionDigits: 2, maximumFractionDigits: 2};
    return new Intl.NumberFormat("pt-BR", options).format(value/100);
};/** //////////////////////////////////////////////////////////// */


function selectOptgroupAccount(select, optGroup){
    Array.from(select.querySelectorAll('optgroup'))
    .forEach(group=> group.style.display= "none");
    select.querySelector(optGroup).style.display="";   
};/** /////////////////////////////////////////// */


function clearNodeElements(target, validity){ 
    const required= Array.from(document.querySelectorAll(':required'));
    const index= required.indexOf(target);  
    for (i= required.length - 1; i > index; i --){
        required[i].value= ''; 
        required[i].disabled= true;
    }/** /////////////////////////////////////////////////////////// */  
};/** ////////////////////////////////////////////////////////////// */ 


function checkValidity(target, validity){
    document.querySelector(target).disabled= validity;
}/** ////////////////////////////////////////////// */


function parentNodeHiddenAttribute(hiddenElement, visibleElement){
    hiddenElement.setAttribute('class', 'hidden');
    visibleElement.removeAttribute('class', ' hidden');
};/** ///////////////////////////////////////////////////////// */


function addNewSelectOption(select, accountKey, textContent, value){
    select.querySelector(`optgroup[class=${accountKey}]`)
    .append(new Option(textContent, value));  
};/** /////////////////////////////////////////////////////////// */


function insertTbodyTableRow(accountKey, dataObject, table, row){
    const newRow= table.querySelector('tbody').insertRow(row);
    const newCell= newRow.insertCell();
    newCell.innerHTML= accountKey;
    Object.values(dataObject).forEach((value)=>{
        const newCell= newRow.insertCell();
        newCell.innerHTML= value;
    });/** //////////////////////////////////////////////////// */
};/** ///////////////////////////////////////////////////////// */


function divMmessageError(message, status){
    const messageArea= document.getElementById("messageArea"); 
    messageArea.previousElementSibling.disabled= status; 
    messageArea.textContent= message;
}/** ////////////////////////////////////////////////////// */


function removeTrClassName(table){
    Array.from(table.querySelectorAll('tr[class]'))
    .forEach((tr)=> tr.removeAttribute('class')); 
}/** /////////////////////////////////////////// */


function removeFilterTable(tbody){
    Array.from(tbody.querySelectorAll('tr[style="display: none;"]'))
    .forEach(row=> row.removeAttribute("style")); 
};/** /////////////////////////////////////////////////////////// */


function gettingReduce(filterData){
    return filterData.reduce((acc, curr)=> acc + parseInt(curr), 0);
};/** /////////////////////////////////////////////////////////// */


function tfootTotalization(filterValues, tfoot){
    Object.keys(filterValues).forEach((key)=>{
        tfoot.querySelector(`th[class=${key}]`)
        .textContent= currencyFormat((gettingReduce(filterValues[key])));
    });/** /////////////////////////////////////////////////////////// */
};/** //////////////////////////////////////////////////////////////// */


function getValuesFromFilterTable(tbody,  tfootCells, obj= new Object){
    Object.keys(tfootCells).forEach(key=>{
        obj[key]= new Array();
        Array.from(tbody.querySelectorAll('tr[style="display: table-row;"]')).forEach(tr=> {   
            obj[key].push(tr.children[tfootCells[key]].textContent.replace(/[^0-9]+/g, ''));        
        });
    });
    return obj;
};/** //////////////////////////////////////////////////////////////////////////////////// */


function getTfootCellsByClassName(tfootCells, obj= new Object()){ 
    Array.from(tfootCells).forEach((th, index)=> {
        if (th.className) obj[th.className]= index
    });
    return obj
};/** ///////////////////////////////////////////////////////// */


function displayRangeOfTable(tbody, maxOfRange, minOfRange){
    try{
        Array.from(tbody.rows).forEach((row)=>{
            const rangeContent= Number(row.children[0].textContent);
            
            rangeContent > minOfRange && rangeContent < maxOfRange ?
            row.removeAttribute("style") :
            row.setAttribute("style", "display: none;");                  
        });
    }catch(error){divMmessageError(`displayRangeOfTable - ${error}`, false)}    
};/** /////////////////////////////////////////////////////////////////// */


function displayFilterTable(tbody, column, textContent){
    try{
        Array.from(tbody.rows).forEach((row)=>{
            row.children[column].textContent.toUpperCase()=== textContent.toUpperCase()?
            row.removeAttribute("style") :
            row.setAttribute("style", "display: none;");
        }); 
    }catch(error){divMmessageError(`displayFilterTable - ${error}`, false)}    
};/** /////////////////////////////////////////////////////////////////////////// */



