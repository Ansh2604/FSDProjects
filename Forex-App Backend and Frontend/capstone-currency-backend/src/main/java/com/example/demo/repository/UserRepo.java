package com.example.demo.repository;

import org.springframework.data.jpa.repository.JpaRepository;


import org.springframework.stereotype.Repository;


import com.example.demo.model.Users;
import java.util.List;


@Repository
public interface UserRepo extends JpaRepository<Users, String> {
	
	List<Users> findByEmailid(String emailid);

}
