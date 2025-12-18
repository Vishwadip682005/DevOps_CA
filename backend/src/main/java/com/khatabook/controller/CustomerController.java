package com.khatabook.controller;

import com.khatabook.model.Customer;
import com.khatabook.model.CustomerRequest;
import com.khatabook.model.CustomerResponse;
import com.khatabook.model.User;
import com.khatabook.service.CustomerService;
import com.khatabook.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
@CrossOrigin
public class CustomerController {

    private final CustomerService customerService;
    private final UserService userService;

    public CustomerController(CustomerService customerService, UserService userService) {
        this.customerService = customerService;
        this.userService = userService;
    }

    private User getCurrentUser(Authentication authentication) {
        String email = authentication.getName();
        return userService.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PostMapping
    public ResponseEntity<Customer> createCustomer(@Valid @RequestBody CustomerRequest request,
                                                   Authentication authentication) {
        User owner = getCurrentUser(authentication);
        Customer created = customerService.createCustomer(owner, request.getName(), request.getPhone());
        return ResponseEntity.ok(created);
    }

    @GetMapping
    public ResponseEntity<List<CustomerResponse>> getCustomers(Authentication authentication) {
        User owner = getCurrentUser(authentication);
        List<CustomerResponse> customers = customerService.getCustomersWithBalance(owner);
        return ResponseEntity.ok(customers);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCustomer(@PathVariable Long id,
                                            Authentication authentication) {
        User owner = getCurrentUser(authentication);
        customerService.deleteCustomer(owner, id);
        return ResponseEntity.noContent().build();
    }
}


