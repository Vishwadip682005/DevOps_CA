package com.khatabook.controller;

import com.khatabook.model.*;
import com.khatabook.service.CustomerService;
import com.khatabook.service.ExpenseService;
import com.khatabook.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@CrossOrigin
public class ExpenseController {

    private final ExpenseService expenseService;
    private final UserService userService;
    private final CustomerService customerService;

    public ExpenseController(ExpenseService expenseService,
                             UserService userService,
                             CustomerService customerService) {
        this.expenseService = expenseService;
        this.userService = userService;
        this.customerService = customerService;
    }

    private User getCurrentUser(Authentication authentication) {
        String email = authentication.getName();
        return userService.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @GetMapping
    public ResponseEntity<List<Expense>> getExpenses(@RequestParam Long customerId,
                                                     Authentication authentication) {
        User owner = getCurrentUser(authentication);
        Customer customer = customerService.getCustomerForOwner(owner, customerId);
        List<Expense> expenses = expenseService.getExpensesForCustomer(customer);
        return ResponseEntity.ok(expenses);
    }

    @PostMapping
    public ResponseEntity<Expense> addExpense(@Valid @RequestBody ExpenseRequest request,
                                              Authentication authentication) {
        User owner = getCurrentUser(authentication);
        Customer customer = customerService.getCustomerForOwner(owner, request.getCustomerId());
        ExpenseType type = ExpenseType.valueOf(request.getType().toUpperCase());
        Expense created = expenseService.addExpense(customer, request.getAmount(),
                request.getDescription(), type);
        return ResponseEntity.ok(created);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteExpense(@PathVariable Long id,
                                           @RequestParam Long customerId,
                                           Authentication authentication) {
        User owner = getCurrentUser(authentication);
        Customer customer = customerService.getCustomerForOwner(owner, customerId);
        expenseService.deleteExpenseForCustomer(customer, id);
        return ResponseEntity.noContent().build();
    }
}


