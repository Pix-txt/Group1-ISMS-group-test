
    // Fagbayi Idayat Ebunoluwa
    // This is an object which represents the products in our inventory
function Product(ProductName, Price){
    this.ProductName = ProductName;
    this.Price = Price;
}


    // Fagbayi Idayat Ebunoluwa
    // These variables are our current balance and our inventory list
let CurrentBalance = 10000;
Productlist = [];

    // Fagbayi Idayat Ebunoluwa
    // Onwurah Elochukwu Justin Chisomaga
    // This function allows you to withdraw a certain amount (WithdrawAmount) from your balance
    // It then prints a receipt with your old balance and new balance
function Withdrawal(){
    const WithdrawAmount = 2000;
    let OldBalance = CurrentBalance;
    CurrentBalance -= WithdrawAmount;
    console.log('...');
    console.log('Your old balance was '+ OldBalance);
    console.log('You withdrew '+ WithdrawAmount);
    console.log('Your new balance is N' + CurrentBalance);
}

    // Mozie Chimidiuso Alexandra
    // Okolo Michelle Ojochelumi
    //This function shows the balance of the user
function CheckBalance(){
    console.log('...');
    console.log('Your balance is N' + CurrentBalance);

}

    // Clifford Daokorite Darego
    // Agbor-Agabi David Iripiatabuch
    // This function allows you to deposit a certain amount (DepositAmount) from your balance
    // It then prints a receipt with your old balance and new balance
function Deposit(){
    let DepositAmount = 1000;
    let OldBalance = CurrentBalance;
    CurrentBalance += DepositAmount;
    console.log('...');
    console.log('Your old balance was '+ OldBalance);
    console.log('You deposited '+ DepositAmount);
    console.log('Your new balance is N' + CurrentBalance); 
}


    // Oteri Ejiroghene
    // Onuorah Sovennah Irina Ruviaama
    // This product allows you to add a product to the inventory of the POS(Productlist)
    // We demonstrated it using two products
function AddProduct(){
    NewProduct1 = new Product('Book', 400);
    NewProduct2 = new Product('Pen', 300);
    Productlist.push(NewProduct1)
    Productlist.push(NewProduct2)
    console.log('...');
    console.log('New product has been added');  
}


    // This function shows the user all the products in the products list using a for loop
    // Sanda Koyinsolaoluwa Omoteniola
    // Fagbayi Idayat Ebunoluwa
function ShowProducts(){
    console.log('...');
    for(y in Productlist){
        console.log(Productlist[y])
    }

}





CheckBalance()



Deposit()



Withdrawal()



AddProduct()



ShowProducts()