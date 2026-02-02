package com.natwest.contactus.service;


import com.natwest.contactus.model.ContactUs;
import com.natwest.contactus.repository.ContactUsrepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ContactUsServiceImpl implements ContactUsService {

    private final ContactUsrepository contactUsRepository;

    @Autowired
    public ContactUsServiceImpl(ContactUsrepository contactUsRepository) {
        this.contactUsRepository = contactUsRepository;
    }

    @Override
    public ContactUs saveContactUs(ContactUs contactUs) {
        return contactUsRepository.save(contactUs);
    }

    @Override
    public List<ContactUs> getAllContactUs() {
        return contactUsRepository.findAll();
    }

    @Override
    public ContactUs getContactUsByEmail(String email) {
        return contactUsRepository.findByEmail(email);
    }

    @Override
    public void deleteContactUs(String email) {
        ContactUs contactUs = contactUsRepository.findByEmail(email);
        if (contactUs != null) {
            contactUsRepository.delete(contactUs);
        }
    }
}
