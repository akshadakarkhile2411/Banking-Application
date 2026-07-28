package net.javaguides.banking_app.Controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import net.javaguides.banking_app.Dto.Accountdto;
import net.javaguides.banking_app.Service.Accountservice;

@CrossOrigin
@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    private final Accountservice accountservice;

    public AccountController(Accountservice accountservice){
        this.accountservice = accountservice;
    }

    @PostMapping
    public ResponseEntity<Accountdto> addaccount(@RequestBody Accountdto accountdto){
        return new ResponseEntity<>(
                accountservice.createaccount(accountdto),
                HttpStatus.CREATED
        );
    }
    //getaccountbyid
    @GetMapping("/{id}")
    public ResponseEntity<Accountdto>getAccountById(@PathVariable Long id){
    	Accountdto accountdto=accountservice.getAccountById(id);
    	return ResponseEntity.ok(accountdto);
    }
    //Deposit 
    @PutMapping("/{id}/deposit")
   public ResponseEntity<Accountdto>deposit(@PathVariable Long id,  @RequestBody Map <String,Double> requests){
   Double amount=requests.get("amount");

   if(amount == null){
       throw new RuntimeException("Amount is required");
   }
   Accountdto accountdto = accountservice.deposit(id,amount);
  return ResponseEntity.ok(accountdto);
   }
    //withdraw rest API
    @PutMapping("/{id}/withdraw")
    public ResponseEntity <Accountdto> withdraw(@PathVariable Long id, @RequestBody Map <String,Double> requests){
    	   Double amount=requests.get("amount");
    	   Accountdto accountdto = accountservice.withdraw(id,amount);
    	   return ResponseEntity.ok(accountdto);
    	    }
    @GetMapping
    public ResponseEntity<List<Accountdto>> getAllAccounts(){
 	   List<Accountdto>accounts=accountservice.getAllAccounts();
 	   return ResponseEntity.ok(accounts);
 	    }
    //delete account
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAccount(@PathVariable Long id){
    	accountservice.deleteAccount(id);
    	return ResponseEntity.ok("Account is delected successfully..!!");
    }
}

    



