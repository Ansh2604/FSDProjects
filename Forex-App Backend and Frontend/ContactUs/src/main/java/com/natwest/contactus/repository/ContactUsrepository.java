package com.natwest.contactus.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.natwest.contactus.model.ContactUs;

@Repository
public interface ContactUsrepository extends JpaRepository<ContactUs, String> {
    ContactUs findByEmail(String email);
}
