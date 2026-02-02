package com.natwest.contactus.service;

import com.natwest.contactus.model.ContactUs;

import java.util.List;

public interface ContactUsService {
    ContactUs saveContactUs(ContactUs contactUs);

    List<ContactUs> getAllContactUs();

    ContactUs getContactUsByEmail(String email);

    void deleteContactUs(String email);
}
