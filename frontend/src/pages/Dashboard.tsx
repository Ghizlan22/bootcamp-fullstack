// frontend/src/pages/Dashboard.tsx

import React, { useEffect, useState } from 'react';
import { patientService } from '../services/api';

const Dashboard: React.FC = () => {
  const [patientCount, setPatientCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const patients = await patientService.getAllPatients();
        setPatientCount(patients.length);
      } catch (error) {
        console.error('Erreur chargement dashboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const stats = [
    { 
      title: 'Total Patients', 
      value: loading ? '...' : patientCount, 
      color: '#4CAF50',
      icon: '👥'
    },
    { 
      title: 'Rendez-vous', 
      value: '0', 
      color: '#2196F3',
      icon: '📅'
    },
    { 
      title: 'Utilisateurs', 
      value: '2', 
      color: '#FF9800',
      icon: '👤'
    },
    { 
      title: 'Système', 
      value: 'OK', 
      color: '#9C27B0',
      icon: '⚡'
    }
  ];

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Tableau de bord</h1>
      
      <div style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <div key={index} style={{...styles.statCard, borderBottomColor: stat.color}}>
            <div style={styles.statHeader}>
              <span style={styles.statIcon}>{stat.icon}</span>
              <h3 style={styles.statTitle}>{stat.title}</h3>
            </div>
            <p style={{...styles.statValue, color: stat.color}}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div style={styles.actionsSection}>
        <h2 style={styles.sectionTitle}>Actions rapides</h2>
        <div style={styles.actionsGrid}>
          <button 
            style={styles.actionButton}
            onClick={() => window.location.href = '/patients'}
          >
            📋 Voir les patients
          </button>
          <button 
            style={styles.actionButton}
            onClick={() => alert('Fonctionnalité à venir')}
          >
            ➕ Nouveau patient
          </button>
          <button 
            style={styles.actionButton}
            onClick={() => alert('Fonctionnalité à venir')}
          >
            📊 Statistiques
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  title: {
    color: '#333',
    marginBottom: '30px',
    fontSize: '2em',
    borderBottom: '3px solid #4CAF50',
    paddingBottom: '10px',
    display: 'inline-block',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px',
  },
  statCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    borderBottom: '4px solid',
    transition: 'transform 0.3s',
    cursor: 'pointer',
  },
  statHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '15px',
  },
  statIcon: {
    fontSize: '24px',
    marginRight: '10px',
  },
  statTitle: {
    margin: 0,
    fontSize: '16px',
    color: '#666',
    fontWeight: '500',
  },
  statValue: {
    margin: 0,
    fontSize: '32px',
    fontWeight: 'bold',
  },
  actionsSection: {
    marginTop: '20px',
  },
  sectionTitle: {
    color: '#333',
    marginBottom: '20px',
    fontSize: '1.5em',
  },
  actionsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '15px',
  },
  actionButton: {
    padding: '15px 20px',
    fontSize: '16px',
    
    borderRadius: '8px',
    backgroundColor: '#f8f9fa',
    color: '#333',
    cursor: 'pointer',
    transition: 'all 0.3s',
    border: '1px solid #ddd',
    textAlign: 'left' as const,
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
};

export default Dashboard;