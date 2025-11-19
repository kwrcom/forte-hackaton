import asyncio
from app.database import engine
from app.models import Client, Transaction, User
from app.auth import get_password_hash
from sqlmodel.ext.asyncio.session import AsyncSession
from sqlalchemy.orm import sessionmaker
from datetime import datetime, timedelta
import random

async def seed_data():
    async_session = sessionmaker(
        engine, class_=AsyncSession, expire_on_commit=False
    )
    
    async with async_session() as session:
        # Check if data exists
        # For simplicity, we just add if empty or always add for demo
        
        # Create Admin User
        admin_email = "admin@example.com"
        # Check if admin exists
        # ... (skipping check for brevity in this script, assuming fresh db or handling unique constraint error)
        
        try:
            admin = User(
                email=admin_email, 
                hashed_password=get_password_hash("admin"), 
                full_name="Admin User"
            )
            session.add(admin)
        except Exception:
            pass # Already exists

        # Create Clients
        clients_data = [
            {"name": "Alice Smith", "email": "alice@example.com", "risk_profile": "Low", "avatar": "AS"},
            {"name": "Bob Jones", "email": "bob@example.com", "risk_profile": "High", "avatar": "BJ"},
            {"name": "Charlie Day", "email": "charlie@example.com", "risk_profile": "Medium", "avatar": "CD"},
            {"name": "Diana Prince", "email": "diana@example.com", "risk_profile": "Low", "avatar": "DP"},
            {"name": "Evan Wright", "email": "evan@example.com", "risk_profile": "Critical", "avatar": "EW"},
        ]
        
        for c in clients_data:
            try:
                client = Client(**c)
                session.add(client)
            except:
                pass

        # Create Transactions
        cities = [
            {"name": "New York", "lat": 40.7128, "lng": -74.0060},
            {"name": "London", "lat": 51.5074, "lng": -0.1278},
            {"name": "Tokyo", "lat": 35.6762, "lng": 139.6503},
        ]
        
        for i in range(20):
            city = random.choice(cities)
            is_fraud = random.random() > 0.85
            status = "fraud" if is_fraud else "safe"
            risk_score = 90 + random.random() * 10 if is_fraud else random.random() * 30
            
            tx = Transaction(
                id=f"tx_{i}_{random.randint(1000,9999)}",
                amount=random.randint(100, 5000),
                sender=f"User-{random.randint(1, 100)}",
                receiver=f"Merchant-{random.randint(1, 50)}",
                timestamp=datetime.utcnow() - timedelta(minutes=random.randint(1, 600)),
                status=status,
                risk_score=risk_score,
                lat=city["lat"],
                lng=city["lng"],
                city=city["name"]
            )
            session.add(tx)

        await session.commit()
        print("Data seeded successfully")

if __name__ == "__main__":
    asyncio.run(seed_data())
