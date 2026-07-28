package net.javaguides.banking_app.Service.impl;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import java.util.stream.Stream;
import java.util.stream.StreamSupport;

import net.javaguides.banking_app.Dto.Accountdto;
import net.javaguides.banking_app.Service.Accountservice;
import net.javaguides.banking_app.entity.Account;
import net.javaguides.banking_app.mapper.AccountMapper;
import net.javaguides.banking_app.repository.Accountrepository;
@Service
public class Accountserviceimpl  implements Accountservice{
	private Accountrepository accountrepository;

	public Accountserviceimpl(Accountrepository accountrepository) {
		
		this.accountrepository = accountrepository;
	}

	@Override
	public Accountdto createaccount(Accountdto accountdto) {
		Account account=AccountMapper.mapToAccount(accountdto);
	 Account savedAccount=	accountrepository.save(account);
		return AccountMapper.mapToAccountDto(savedAccount);
	}

	@Override
	public Accountdto getAccountById(Long Id) {
	Account account=	accountrepository.findById(Id).orElseThrow(()->new RuntimeException("Account does not exist.."));
		return AccountMapper.mapToAccountDto(account);
	}

	@Override
	public Accountdto deposit(Long id, double amount) {
		Account account=	accountrepository.findById(id).orElseThrow(()->new RuntimeException("Account does not exist.."));
		
		double total =account.getBalance ()+ amount;
		 account.setBalance(total);
		Account savedAccount= accountrepository.save(account);
	
		return AccountMapper.mapToAccountDto(savedAccount);
	}

	@Override
	public Accountdto withdraw(Long id, double amount) {
		Account account=	accountrepository.findById(id).orElseThrow(()->new RuntimeException("Account does not exist.."));
		if(account.getBalance() < amount){
		
		
			throw new RuntimeException("Insufficient Amount");
		}
			double total =account.getBalance ()- amount;
			 account.setBalance(total);
		Account savedAccount =	 accountrepository.save(account);
		
		
		return AccountMapper.mapToAccountDto(savedAccount);
	}

	@Override
	public List<Accountdto> getAllAccounts() {
		List<Account>accounts =accountrepository.findAll();
		 List<Accountdto>dtoList=new ArrayList<>();
		 for(Account acc:accounts){
			 Accountdto dto=AccountMapper.mapToAccountDto(acc);
			 dtoList.add(dto);
		 }
		 return dtoList;
		
	}

	@Override
	public void deleteAccount(Long id) {
		Account account=	accountrepository.findById(id).orElseThrow(()->new RuntimeException("Account does not exist.."));
		accountrepository.deleteById(id);
		
	}
	
		
	}
	




