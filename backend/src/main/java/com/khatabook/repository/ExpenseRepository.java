package com.khatabook.repository;

import com.khatabook.model.Customer;
import com.khatabook.model.Expense;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByCustomer(Customer customer);

    Optional<Expense> findByIdAndCustomer(Long id, Customer customer);
}



