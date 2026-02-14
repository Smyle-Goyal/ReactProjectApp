import React from 'react';
import ProductCard from './ProductCard';
import LibraryManager from './LibraryManager';
import PersonHierarchy from './PersonHierarchy';
import './App.css';

function Home() {
  return (
    <div className="Home">
      <header className="app-header">
        <h1>React Lab Experiments</h1>
        <p>CO1 & CO2 Mapped Assignments</p>
      </header>

      <main>
        {/* Experiment 1: Product Card */}
        <section className="experiment-section">
          <h2>Exp 1: ProductCard Component</h2>
          <div className="product-grid">
            <ProductCard 
              title="Wireless Headphones"
              price="199.99"
              description="High fidelity noise cancelling headphones."
              image="https://via.placeholder.com/150"
              inStock={true}
            />
            <ProductCard 
              title="Smart Watch"
              price="250.00"
              description="Track your fitness and sleep."
              image="https://via.placeholder.com/150"
              inStock={false}
            />
          </div>
        </section>

        <hr />

        {/* Experiment 2: Library Management */}
        <section className="experiment-section">
          <h2>Exp 2: Library Management UI</h2>
          <LibraryManager />
        </section>

        <hr />

        {/* Experiment 3: Person Hierarchy */}
        <section className="experiment-section">
          <h2>Exp 3: Person Class Hierarchy</h2>
          <PersonHierarchy />
        </section>
      </main>
    </div>
  );
}

export default Home;
