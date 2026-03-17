import { Component, OnInit } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  user = {
    username: "",
    password: ""
  }
  
  data: any = [];

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit() {
  }

  onSubmit(){
    this.http.post("http://localhost:3000/auth/login", this.user)
      .subscribe(data => {
        this.data = data;

        console.log(this.data.roles)

        // Guardar el token y el rol del usuario en localStorage
        localStorage.setItem('token', this.data.token);
        localStorage.setItem('role', this.data.roles);

        console.log(this.data.password);
        this.router.navigate(['/index', { token: this.data.token, password: this.data.password}]);
      })
  }

}