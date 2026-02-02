package com.natwest.contactus.controller;
import com.natwest.contactus.model.ContactUs;
import com.natwest.contactus.service.ContactUsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;


@CrossOrigin
@RestController
@RequestMapping("/api/v1")
public class ContactUsController {
    private final ContactUsService contactUsService;
    @Autowired
    public ContactUsController(ContactUsService contactUsService) {
    	System.out.println(contactUsService.getClass());
        this.contactUsService = contactUsService;
    }
    @PostMapping("/add")
    public ContactUs addContactUs(@RequestBody ContactUs contactUs) {
        return contactUsService.saveContactUs(contactUs);
    }
    @GetMapping("/all")
    public List<ContactUs> getAllContactUs() {
        return contactUsService.getAllContactUs();
    }
    @GetMapping("/{email}")
    public ContactUs getContactUsById(@PathVariable String email) {
        return contactUsService.getContactUsByEmail(email);
    }
    @DeleteMapping("/{email}")
    public void deleteContactUs(@PathVariable String email) {
        contactUsService.deleteContactUs(email);
    }
}