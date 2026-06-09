const users = async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const data = await response.json();
    data.forEach(user => {
      console.log(user.email);
    });
  } catch (error) {
    console.error('Error fetching users:', error);
  }
};

users();