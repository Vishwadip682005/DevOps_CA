package com.khatabook.repository;

import com.khatabook.model.Customer;
import com.khatabook.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

    List<Customer> findByOwner(User owner);

    Optional<Customer> findByIdAndOwner(Long id, User owner);

    boolean existsByOwnerAndPhone(User owner, String phone);
}


