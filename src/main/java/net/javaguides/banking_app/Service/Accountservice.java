package net.javaguides.banking_app.Service;

import java.util.List;

import net.javaguides.banking_app.Dto.Accountdto;


public interface Accountservice {
	Accountdto createaccount(Accountdto account);
	Accountdto getAccountById(Long id);
	Accountdto deposit(Long id,double amount);
	Accountdto withdraw(Long id,double amount);
	List<Accountdto>getAllAccounts();
	void deleteAccount(Long id);
	

}
