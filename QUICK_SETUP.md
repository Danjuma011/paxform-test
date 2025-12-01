# Quick Setup Guide

## Step 1: Set up subdomains in /etc/hosts

Run this command in your terminal (it will ask for your password):

```bash
./setup-hosts.sh
```

Or manually edit `/etc/hosts`:
```bash
sudo nano /etc/hosts
```

Add these lines:
```
127.0.0.1 forms.localhost
127.0.0.1 digest.localhost
127.0.0.1 form.localhost
```

## Step 2: Flush DNS cache

```bash
sudo dscacheutil -flushcache
sudo killall -HUP mDNSResponder
```

## Step 3: Access your apps

- Main app: http://localhost:5174
- Forms app: http://forms.localhost:5174
- Digest app: http://digest.localhost:5174
- Form app: http://form.localhost:5174

Each one can be installed independently!
