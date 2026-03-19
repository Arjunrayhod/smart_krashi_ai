# AWS Deployment Guide - Smart Krishi AI

Follow these steps to host your application on an AWS EC2 instance.

### 1. AWS EC2 Setup
- Launch an EC2 Instance (Ubuntu 22.04 LTS recommended).
- **Security Group**:
  - Add **Inbound Rule**: Type: HTTP, Port: 80, Source: 0.0.0.0/0
  - Add **Inbound Rule**: Type: SSH, Port: 22, Source: Your IP

### 2. Install Docker on EC2
Connect to your instance via SSH and run:
```bash
sudo apt update
sudo apt install docker.io docker-compose -y
sudo systemctl start docker
sudo systemctl enable docker
sudo usermod -aG docker $USER
# Logout and log back in for group changes to take effect
```

### 3. Transfer Files
On your **Local Machine**, use SCP to transfer the project (assuming `varhsa.pem` is your key):
```bash
# Transfer the entire folder
scp -i "varhsa.pem" -r . ubuntu@<YOUR_EC2_PUBLIC_IP>:/home/ubuntu/smart_krashi_ai
```

### 4. Configure .env on Server
SSH into your EC2 and create the `.env` file:
```bash
cd ~/smart_krashi_ai
nano .env
# Paste your .env content here and save (Ctrl+O, Enter, Ctrl+X)
```

### 5. Run the Application
```bash
docker-compose up --build -d
```

Your app will now be live at `http://<YOUR_EC2_PUBLIC_IP>`.
