package com.natwest.contactus.model;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name="ContactUs")
public class ContactUs {
    private String name;
    @Id
    private String email;
    private String subject;
    private String message;

public ContactUs() {}

    public ContactUs(String name, String email, String subject, String message) {
        this.name = name;
        this.email = email;
        this.subject = subject;
        this.message = message;
    }
    // Getters and setters for the fields
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getEmail() {
        return email;
    }
    public void setEmail(String email) {
        this.email = email;
    }
    public String getSubject() {
        return subject;
    }
    public void setSubject(String subject) {
        this.subject = subject;
    }
    public String getMessage() {
        return message;
    }
    public void setMessage(String message) {
        this.message = message;
    }
	@Override
	public String toString() {
		return "ContactUs [name=" + name + ", email=" + email + ", subject=" + subject + ", message=" + message + "]";
	}
	
}