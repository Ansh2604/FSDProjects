package com.example.demo.service;

import java.util.ArrayList;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.example.demo.model.JWTResponse;
import com.example.demo.model.Users;

import com.example.demo.repository.UserRepo;

@Service
public class MyUserDetailService implements UserDetailsService {

	
	@Autowired
	UserRepo UserRepo; 
	
	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		
		
		
		 Users netflixUser = UserRepo.findByEmailid(username).get(0);
		 
		return new User(netflixUser.getEmailid(), netflixUser.getPassword(), new ArrayList<>()) ;
	}
	
//	public static void main(String[] args) {
//		
//		JWTResponse jwt = new JWTResponse();
//		jwt.setJwtToken("abc");
//		JWTResponse jwt1 = new JWTResponse("xyz");
//		
//		System.out.println(jwt.getJwtToken());
//		System.out.println(jwt1.getJwtToken());
//	}

}
