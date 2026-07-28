package net.javaguides.banking_app.mapper;


import net.javaguides.banking_app.Dto.Accountdto;
import net.javaguides.banking_app.entity.Account;

public class AccountMapper {


	    public static Account mapToAccount(Accountdto accountdto){
	        Account account=new Account(
	            accountdto.getId(),
	            accountdto.getAccountHolderName(),
	            accountdto.getBalance()
	           
	        );
	        return account;
	    }

	    public static Accountdto mapToAccountDto(Account account){
	       Accountdto accountdto=new Accountdto(
	            account.getId(),
	            account.getAccountHolderName(),
	            account.getBalance()
	        );
	        return accountdto;
	    }
	}

	

