/** ////////////////////////////////// */
function getDataLocalSotrage(localItem){      
    if (!localStorage.getItem(localItem)) return;
    return JSON.parse(localStorage.getItem(localItem));     
};/** ////////////////////////////////////////////// */

// console.log(getDataLocalSotrage('accountBook'))

function addAccountSheetLocalStorage(accountKey, textValue){ 
    if(!accountSheet[accountKey]) accountSheet[accountKey]= new Object();
    const index= Object.keys(accountSheet[accountKey]).length || 0;
    accountSheet[accountKey][index]= textValue;
    localStorage.setItem('accountSheet', JSON.stringify(accountSheet));
};/** //////////////////////////////////////////////////////////////// */


function addAccountBookLocalStorage(accountKey, accountData){
    const accountBook= getDataLocalSotrage("accountBook") || new Object();
    if(!accountBook[accountKey]) accountBook[accountKey]= new Object();
    const index= Object.values(accountBook[accountKey]).length || 0;
    accountBook[accountKey][index]= accountData;
    localStorage.setItem('accountBook', JSON.stringify(accountBook)); 
};/** //////////////////////////////////////////////////////////////// */


function optionsSelectReport(accountBook, listOptions= new Object() ){    
    const years= new Set();
    const fullYear= new Date().getFullYear();
    Object.keys(accountBook).sort().reverse().forEach((key)=>{
        if (key.slice(0, 4) == fullYear){
        const month= `${key.slice(-2)}-01-${fullYear}`;    
        const longMmonth= new Date(month).toLocaleDateString('pt-br',{month:'long'});
        listOptions[key]= `${longMmonth}-${fullYear}`;
        }else{years.add(key.slice(0, 4)) }
    })  
    Array.from(years).sort().reverse().forEach((year)=> 
        listOptions[`${year}12`]=`Ano-${year}`);
    return listOptions;    
};/** //////////////////////////////////////////////////////////////////////////// */


async function addObjectOptions(optGroup, selectOptions){      
    Object.keys(selectOptions).forEach(key=> {
        const newOption= new Option(selectOptions[key], key);
        optGroup.append(newOption);
    });/** /////////////////////////////////////////////// */
};/** //////////////////////////////////////////////////// */


function reverseSortSelectOptions(optGroup, selectOptions){
    Object.keys(selectOptions)
    .reverse()
    .forEach(key=> {
        const newOption= new Option(selectOptions[key], key);
        optGroup.append(newOption);
    })    
}

async function addKeyObjectOptions(account, accountSheet){
    Object.keys(accountSheet).forEach(key=> {
        const optGroup= account.querySelector(`optgroup[class="${key}"]`);  
        addObjectOptions(optGroup,  accountSheet[key]);        
    });/** //////////////////////////////////////////////////////////// */ 
};/** ///////////////////////////////////////////////////////////////// */


async function insertNewCellTableRow (newRow, cells){
    Array.from(cells).forEach((cell)=> {
        const newCell= newRow.insertCell();
        newCell.textContent= cell;
    });/** /////////////////////////////////////// */   
};/** //////////////////////////////////////////// */


async function addAccountBook(tbody, accountBook, sortAccountBook){
    sortAccountBook= Object.fromEntries(Object.entries(accountBook)
                     .sort((a, b) =>a[0].localeCompare(b[0])));
    Object.keys(sortAccountBook).forEach((key)=>{
        Object.keys(sortAccountBook[key]).forEach((index)=>{
            const newRow= tbody.insertRow(0);        
            insertNewCellTableRow(newRow, [key, index]);  
            insertNewCellTableRow(newRow, Object.values(sortAccountBook[key][index]));             
        });/** //////////////////////////////////////////////////////////////////// */
    });/** //////////////////////////////////////////////////////////////////////// */
};/** ///////////////////////////////////////////////////////////////////////////// */


async function accountFormLoctionPathName(location){
    try{
        const accountBook= getDataLocalSotrage("accountBook") || new Object();
        const accountSheet= getDataLocalSotrage("accountSheet") || new Object();
        const tbody= document.querySelector('table[id="accountTable"] tbody');
        const account= document.querySelector('select[id="account"]');  
        const reportOptgroup= document.querySelector('select[id="selectReport"] optgroup'); 
        const reportOptions= optionsSelectReport(accountBook);          
        if (reportOptions) reverseSortSelectOptions(reportOptgroup, reportOptions);         
        if (accountSheet) addKeyObjectOptions(account, accountSheet);
        if (accountBook) addAccountBook(tbody, accountBook);
        divMmessageError("Página Carregada com Sucesso!", true);
    }catch(error){divMmessageError(`accountFormLoctionPathName - ${error}`, false)};
};/** ////////////////////////////////////////////////////////////////////////////////// */
window.addEventListener("load", (event)=> accountFormLoctionPathName());
/** ///////////////////////////////////////////////////////////////// */


function deleteAccountFromAccountBook(key, keyIndex){
    try{
        const accountBook= getDataLocalSotrage("accountBook") || new Object();
        delete accountBook[key][keyIndex];
        localStorage.setItem('accountBook', JSON.stringify(accountBook)); 
        divMmessageError("Item excluído com sucesso!", true)
    }catch(error){divMmessageError(`deleteAccountFromAccountBook - ${error}`, false)};
}/** ////////////////////////////////////////////////////////////////////////////// */


