package com.khatabook.service;

import com.khatabook.model.Customer;
import com.khatabook.model.Expense;
import com.khatabook.model.ExpenseType;
import com.khatabook.repository.ExpenseRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Service
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public ExpenseService(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    public List<Expense> getExpensesForCustomer(Customer customer) {
        return expenseRepository.findByCustomer(customer);
    }

    public Expense addExpense(Customer customer, BigDecimal amount, String description, ExpenseType type) {
        Expense expense = new Expense();
        expense.setUser(customer.getOwner());
        expense.setCustomer(customer);
        expense.setAmount(amount);
        expense.setDescription(description);
        expense.setType(type);
        return expenseRepository.save(expense);
    }

    public void deleteExpenseForCustomer(Customer customer, Long expenseId) {
        Expense expense = expenseRepository.findByIdAndCustomer(expenseId, customer)
                .orElseThrow(() -> new RuntimeException("Expense not found for this customer"));
        expenseRepository.delete(expense);
    }
}



