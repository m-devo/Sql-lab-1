Assigning a passowrd
sudo mysql

ALTER USER 'root'@'localhost' IDENTIFIED WITH 'mysql_native_password' BY 'YourNewPassword';

FLUSH PRIVILEGES;