import React from 'react';
import { Link, Outlet } from 'react-router-dom';

function Products(props) {
    return (
        <div>
            <h1>Products</h1>
            <Link to="/products/men">Men</Link>
            <br />
            <Link to="/products/women">Women</Link>
            <br />
            <Link to="/products/kids">Kids</Link>
            <Outlet />
        </div>
    );
}

function Men(props) {
    return (
        <div>
            <h1>Men Products</h1>
        </div>
    );
}

function Women(props) {
    return (
        <div>
            <h1>Women Products</h1>
        </div>
    );
}

function Kids(props) {
    return (
        <div>
            <h1>Children Products</h1>
        </div>
    );
}
export {Products,Men,Women,Kids}
