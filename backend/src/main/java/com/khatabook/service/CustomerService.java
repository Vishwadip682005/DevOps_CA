package com.khatabook.service;

import com.khatabook.model.Customer;
import com.khatabook.model.CustomerResponse;
import com.khatabook.model.Expense;
import com.khatabook.model.ExpenseType;
import com.khatabook.model.User;
import com.khatabook.repository.CustomerRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public Customer createCustomer(User owner, String name, String phone) {
        if (customerRepository.existsByOwnerAndPhone(owner, phone)) {
            throw new RuntimeException("Customer with this phone already exists for this owner");
        }
        Customer c = new Customer();
        c.setOwner(owner);
        c.setName(name);
        c.setPhone(phone);
        return customerRepository.save(c);
    }

    @Transactional(readOnly = true)
    public List<CustomerResponse> getCustomersWithBalance(User owner) {
        List<Customer> customers = customerRepository.findByOwner(owner);
        List<CustomerResponse> responses = new ArrayList<>();

        for (Customer c : customers) {
            BigDecimal totalPaid = BigDecimal.ZERO;
            BigDecimal totalReceived = BigDecimal.ZERO;

            for (Expense e : c.getExpenses()) {
                if (e.getType() == ExpenseType.PAID) {
                    totalPaid = totalPaid.add(e.getAmount());
                } else if (e.getType() == ExpenseType.RECEIVED) {
                    totalReceived = totalReceived.add(e.getAmount());
                }
            }

            CustomerResponse r = new CustomerResponse();
            r.setId(c.getId());
            r.setName(c.getName());
            r.setPhone(c.getPhone());
            r.setTotalPaid(totalPaid);
            r.setTotalReceived(totalReceived);
            r.setBalance(totalPaid.subtract(totalReceived)); // positive = customer owes you
            responses.add(r);
        }

        return responses;
    }

    public Customer getCustomerForOwner(User owner, Long customerId) {
        return customerRepository.findByIdAndOwner(customerId, owner)
                .orElseThrow(() -> new RuntimeException("Customer not found for this owner"));
    }

    public void deleteCustomer(User owner, Long customerId) {
        Customer c = getCustomerForOwner(owner, customerId);
        customerRepository.delete(c);
    }
}


