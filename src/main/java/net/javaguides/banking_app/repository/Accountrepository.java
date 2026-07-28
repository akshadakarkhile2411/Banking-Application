package net.javaguides.banking_app.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import net.javaguides.banking_app.entity.Account;

public interface Accountrepository extends JpaRepository<Account,Long> {
	
	

}
