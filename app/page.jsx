'use client';

import React, { useState, useEffect } from 'react';

export default function Portfolio() {
  const [typingText, setTypingText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [showMessage, setShowMessage] = useState(false);

  const phrases = ["Computer Science Student", "Data Scientist", "Programmer"];

  useEffect(() => {
    const type = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        setTypingText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else {
        setTypingText(currentPhrase.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }

      let typingSpeed = 100;

      if (isDeleting) {
        typingSpeed /= 2;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        typingSpeed = 1500;
        setTimeout(() => setIsDeleting(true), typingSpeed);
        return;
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((phraseIndex + 1) % phrases.length);
        typingSpeed = 500;
      }

      setTimeout(type, typingSpeed);
    };

    const timer = setTimeout(type, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, phraseIndex]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 3000);
  };

  const filterProjects = (category) => {
    setActiveFilter(category);
  };

  const getProjectClasses = (projectType) => {
    if (activeFilter === 'all') return 'pic';
    if (activeFilter === projectType) return 'pic visible';
    return 'pic hidden';
  };

  return (
    <div className="bg min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: "Poppins", sans-serif;
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }

        .bg {
          background: radial-gradient(circle at 15% 85%, #6f42c1 0%, transparent 65%),
                      radial-gradient(circle at 85% 15%, #ff4500 0%, transparent 65%),
                      radial-gradient(circle at 50% 50%, #f39c12 0%, transparent 65%),
                      #212121;
          background-size: 300% 300%;
          background-repeat: no-repeat;
          animation: three-way-move 5s ease infinite;
        }

        @keyframes three-way-move {
          0% { background-position: 0% 0%, 100% 100%, 50% 50%; }
          50% { background-position: 100% 100%, 0% 0%, 50% 0%; }
          100% { background-position: 0% 0%, 100% 100%, 50% 50%; }
        }

        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 50;
          background: rgba(0, 0, 0, 0.2);
          backdrop-filter: blur(4px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .wrap {
          max-width: 1200px;
          margin: auto;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 40px;
        }

        .logo-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .logo {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          object-fit: cover;
        }

        .ttl {
          color: #fff;
          font-weight: 700;
          font-size: 1.2em;
        }

        .menu {
          display: flex;
          gap: 10px;
        }

        .lnk {
          color: #fff;
          text-decoration: none;
          font-weight: 400;
          padding: 8px 18px;
          border-radius: 30px;
          transition: 0.3s;
          border: 1px solid transparent;
        }

        .lnk:hover {
          background: rgba(0, 255, 255, 0.1);
          color: #00FFFF;
          border-color: #00FFFF;
        }

        .hero {
          max-width: 1200px;
          margin: auto;
          padding-top: 100px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          min-height: 90vh;
          padding-left: 40px;
          padding-right: 40px;
        }

        .left {
          color: #fff;
          max-width: 50%;
          padding-left: 30px;
        }

        .right {
          color: #fff;
          max-width: 50%;
          padding-right: 10px;
          align-items: center;
        }

        .intro {
          opacity: 1;
          font-size: 1.1em;
        }

        .name {
          font-size: 4.5rem;
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 10px;
          text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.4);
        }

        .job {
          color: #00BFFF;
          font-weight: 600;
          font-size: 1.5rem;
        }

        .type {
          margin-left: 8px;
          border-right: 2px solid #00BFFF;
          animation: blink-caret 0.75s step-end infinite;
          padding-right: 5px;
          min-width: 5px;
        }

        @keyframes blink-caret {
          from, to { border-color: transparent; }
          50% { border-color: #00BFFF; }
        }

        .desc {
          opacity: 0.9;
          margin-top: 15px;
          line-height: 1.4;
          max-width: 450px;
        }

        .btns {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 25px;
          margin-top: 35px;
        }

        .icons {
          display: flex;
          justify-content: flex-start;
          align-items: center;
          gap: 50px;
          margin-top: 0;
        }

        .ico {
          color: #fff;
          font-size: 1.1em;
          width: 40px;
          height: 40px;
          border: 2px solid white;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          text-decoration: none;
          transition: 0.3s;
        }

        .ico:hover {
          background-color: #0077ff;
          border-color: #0077ff;
          color: white;
        }

        .btn {
          background: #0077ff;
          color: #fff;
          padding: 20px 40px;
          border: 0;
          border-radius: 8px;
          font-weight: 800;
          cursor: pointer;
          transition: 0.3s;
          box-shadow: 0 4px 10px rgba(0, 119, 255, 0.4);
        }

        .btn:hover {
          background: #005bb5;
        }

        .pf {
          width: 450px;
          height: 450px;
          padding: 0;
          border-radius: 50%;
          background: transparent;
          overflow: hidden;
          display: flex;
          align-items: flex-end;
          justify-content: center;
          position: relative;
          border: 3px solid rgba(0, 191, 255, 0.8);
          box-shadow: 0 0 35px rgba(0, 191, 255, 0.6), 0 0 70px rgba(0, 191, 255, 0.3);
          backdrop-filter: blur(10px);
          animation: glowPulse 4s ease-in-out infinite;
        }

        .pf::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: #00BFFF;
          border-radius: inherit;
          filter: blur(40px);
          z-index: 0;
          box-shadow: 0 0 60px 20px rgba(0, 191, 255, 0.8);
        }

        .pf img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: contain;
          object-position: center bottom;
          border-radius: 0;
          transform: translateY(10px);
          z-index: 1;
          position: relative;
        }

        @keyframes glowPulse {
          0%, 100% {
            box-shadow: 0 0 25px rgba(0, 191, 255, 0.4), 0 0 60px rgba(0, 191, 255, 0.2);
          }
          50% {
            box-shadow: 0 0 50px rgba(0, 191, 255, 0.7), 0 0 90px rgba(0, 191, 255, 0.5);
          }
        }

        .about-hero {
          max-width: 1200px;
          margin: auto;
          padding-top: 50px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          min-height: 90vh;
          padding-left: 40px;
          padding-right: 40px;
        }

        .right1 {
          max-width: 1200px;
          margin: auto;
          padding-top: 100px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          min-height: 90vh;
          padding-left: 40px;
          padding-right: 20px;
          text-align: center;
        }

        .about-title, .projects-title {
          font-family: 'Poppins', sans-serif;
          font-size: 2.5rem;
          color: #ffffff;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 40px;
          text-align: center;
          text-shadow: 0 2px 8px rgba(0, 0, 0, 0.6);
        }

        .about-title span, .projects-title span {
          color: #00BFFF;
        }

        .container {
          display: flex;
          gap: 12px;
          max-width: 500px;
          width: 200%;
          background: transparent;
          border: 2px solid rgba(0, 191, 255, 0.8);
          border-radius: 12px;
          padding: 30px;
          overflow-x: auto;
          overflow-y: hidden;
          box-shadow: 0 0 25px rgba(0, 191, 255, 0.7);
          backdrop-filter: blur(15px);
        }

        .container::-webkit-scrollbar {
          height: 8px;
        }

        .container::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 25px;
        }

        .container::-webkit-scrollbar-thumb {
          background: #6e93f7;
          border-radius: 25px;
        }

        .container::-webkit-scrollbar-thumb:hover {
          background: #00BFFF;
        }

        .card {
          display: flex;
          flex: 0 0 100%;
          flex-direction: column;
          align-items: center;
          padding: 10px;
          border-radius: 20px;
          background: transparent;
          border: 2px solid rgba(0, 191, 255, 0.8);
          box-shadow: 0 0 25px rgba(0, 191, 255, 0.5);
          backdrop-filter: blur(8px);
          transition: all 0.3s ease;
        }

        .card:hover {
          box-shadow: 0 0 35px rgba(0, 191, 255, 0.9), 0 0 60px rgba(0, 191, 255, 0.6);
          transform: translateY(-8px);
        }

        .card .image {
          height: 150px;
          width: 150px;
          padding: 4px;
          border-radius: 50%;
          background: rgba(0, 191, 255, 0.5);
          box-shadow: 0 0 25px rgba(0, 191, 255, 0.8), 0 0 40px rgba(0, 191, 255, 0.6);
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .card .image:hover {
          box-shadow: 0 0 35px rgba(0, 191, 255, 1), 0 0 60px rgba(0, 191, 255, 0.8);
          transform: scale(1.05);
        }

        .image img {
          height: 100%;
          width: 100%;
          object-fit: cover;
          border-radius: 50%;
        }

        .card h2 {
          margin-top: 25px;
          color: #00BFFF;
          font-size: 20px;
          font-weight: 600;
          text-align: center;
        }

        .card p {
          margin-top: 15px;
          font-size: 15px;
          font-weight: 400;
          color: #f0ecec;
          text-align: center;
        }

        .pf1 {
          width: 450px;
          height: 450px;
          padding: 0;
          border-radius: 50%;
          background: transparent;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          border: 3px solid rgba(0, 191, 255, 0.8);
          box-shadow: 0 0 35px rgba(0, 191, 255, 0.6), 0 0 70px rgba(0, 191, 255, 0.3);
          backdrop-filter: blur(10px);
          animation: glowPulse 4s ease-in-out infinite;
        }

        .pf1 img {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: contain;
          object-position: center bottom;
          opacity: 0;
          animation: imageFade 12s infinite;
          border-radius: 50%;
          transition: opacity 1.2s ease-in-out;
        }

        .pf1 img:nth-child(1) { animation-delay: 0s; }
        .pf1 img:nth-child(2) { animation-delay: 3s; }
        .pf1 img:nth-child(3) { animation-delay: 6s; }
        .pf1 img:nth-child(4) { animation-delay: 9s; }

        @keyframes imageFade {
          0% { opacity: 0; }
          10%, 25% { opacity: 1; }
          35%, 100% { opacity: 0; }
        }

        .header {
          position: relative;
          height: 100vh;
          background: url('img/bg2.png') center/cover no-repeat;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(6px) brightness(1.2);
        }

        .content {
          position: relative;
          z-index: 1;
        }

        .content h1 {
          font-family: 'Poppins', sans-serif;
          font-size: 2.5rem;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 40px;
          color: #ffffff;
        }

        .content h1 .highlight {
          color: #00BFFF;
          font-weight: 800;
        }

        .services {
          display: flex;
          justify-content: center;
          gap: 40px;
          flex-wrap: wrap;
          padding: 0 40px;
        }

        .service-card {
          display: flex;
          flex-direction: column;
          background: rgba(42, 47, 61, 0.95);
          border-radius: 20px;
          padding: 30px;
          width: 300px;
          text-align: center;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
          border: 2px solid transparent;
          color: white;
        }

        .service-card:hover {
          border-color: #00BFFF;
          box-shadow: 0 0 20px rgba(0, 191, 255, 0.5);
        }

        .service-card .image {
          height: 150px;
          width: 150px;
          margin: 0 auto 25px auto;
          border-radius: 50%;
          padding: 4px;
          background: rgba(0, 191, 255, 0.5);
          box-shadow: 0 0 25px rgba(0, 191, 255, 0.8), 0 0 40px rgba(0, 191, 255, 0.6);
        }

        .service-card h2 {
          font-size: 1.4rem;
          font-weight: 500;
          margin-bottom: 15px;
          color: #00BFFF;
        }

        .service-card p {
          font-size: 1.0rem;
          font-weight: 500;
          opacity: 0.9;
          margin-bottom: 20px;
          line-height: 1.5;
        }

        .button2 {
          margin-top: auto;
          background-color: #00BFFF;
          color: white;
          border: none;
          padding: 10px 20px;
          border-radius: 5px;
          cursor: pointer;
          text-transform: uppercase;
          font-weight: bold;
          transition: background-color 0.3s;
        }

        .button2:hover {
          background-color: #0099cc;
        }

        .mamamoo {
          position: relative;
          min-height: 100vh;
          background: url('img/bg1.png') center/cover no-repeat;
          display: flex;
          justify-content: center;
          align-items: flex-start;
          text-align: center;
          overflow: hidden;
          padding-top: 5%;
          z-index: 1;
        }

        .mamamoo::before {
          content: "";
          position: absolute;
          inset: 0;
          background: inherit;
          filter: blur(4px);
          transform: scale(1.03);
          z-index: 0;
          opacity: 0.95;
        }

        .mamamoo::after {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.18);
          z-index: 0;
        }

        .wait {
          width: 100%;
          position: relative;
          text-align: center;
          color: #fff;
          min-height: 700px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          padding-top: 0;
          z-index: 1;
        }

        .top-content {
          background-color: rgb(113, 112, 112);
          width: 90%;
          margin: 0 auto 20px auto;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 10px;
          border: 2px solid rgba(0, 191, 255, 0.8);
          box-shadow: 0 0 10px rgba(0, 191, 255, 0.6), 0 0 20px rgba(0, 191, 255, 0.4), 0 0 40px rgba(0, 191, 255, 0.3);
        }

        .top-content label {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100%;
          padding: 0 25px;
          margin: 0 20px;
          font-size: 18px;
          color: rgb(245, 239, 239);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .top-content label:hover {
          color: #00bfff;
          text-shadow: 0 0 5px #00bfff, 0 0 10px #00bfff, 0 0 20px #00bfff;
          transform: scale(1.05);
        }

        .emelang {
          width: 90%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, minmax(200px, 1fr));
          justify-content: center;
          align-items: start;
          grid-gap: 20px;
          padding: 10px 2%;
          min-height: 400px;
          max-height: 600px;
          overflow-y: auto;
        }

        .emelang::-webkit-scrollbar {
          width: 8px;
        }

        .emelang::-webkit-scrollbar-thumb {
          background: #00BFFF;
          border-radius: 10px;
        }

        .pic {
          position: relative;
          height: 150px;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 3px 3px 5px lightgray;
          cursor: pointer;
          transition: 0.5s;
          opacity: 1;
          transform: scale(1);
        }

        .pic.hidden {
          opacity: 0;
          transform: scale(0);
          position: absolute;
        }

        .pic img {
          width: 100%;
          height: 150px;
          border-radius: 10px;
          object-fit: cover;
        }

        .pic::before {
          content: attr(data-text);
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: #e8f9ff;
          font-size: 14px;
          font-weight: 500;
          width: 85%;
          text-align: center;
          line-height: 1.5;
          opacity: 0;
          transition: all 0.4s ease;
          z-index: 2;
        }

        .pic::after {
          content: "";
          position: absolute;
          width: 100%;
          height: 0;
          bottom: 0;
          left: 0;
          border-radius: 10px;
          background-color: rgba(0, 191, 255, 0.25);
          box-shadow: 0 0 10px rgba(0, 191, 255, 0.6), 0 0 20px rgba(0, 191, 255, 0.4), 0 0 40px rgba(0, 191, 255, 0.3);
          transition: height 0.3s ease, background-color 0.3s ease;
          z-index: 1;
        }

        .pic:hover::after {
          height: 150px;
        }

        .pic:hover::before {
          opacity: 1;
        }

        .Final-Destination {
          position: relative;
          min-height: 100vh;
          overflow: hidden;
        }

        .Final-Destination::before {
          content: "";
          position: absolute;
          inset: 0;
          background: url("img/bg3.png") center/cover no-repeat;
          filter: blur(10px);
          transform: scale(1.05);
          z-index: 0;
          opacity: 0.8;
        }

        .Contact_man, .contact-wrapper {
          position: relative;
          z-index: 1;
        }

        .Contact_man {
          text-align: center;
          padding-top: 50px;
        }

        .Contact_man p {
          font-size: 1.1em;
          color: #e0ffff;
          margin: 15px auto 50px;
          max-width: 1000px;
          text-align: center;
        }

        .contact-wrapper {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 50px 80px;
          gap: 50px;
        }

        .last-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .contactInfo .box {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .icon.ico {
          width: 50px;
          height: 50px;
          border: 2px solid #00BFFF;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #00BFFF;
          transition: 0.3s;
          margin: 20px 0;
        }

        .icon.ico:hover {
          background-color: #00BFFF;
          color: #222;
          transform: scale(1.1);
        }

        .text h3 {
          color: #00BFFF;
        }

        .text p {
          color: #fff;
        }

        .txt {
          color: #00BFFF;
          text-align: left;
          font-size: 2em;
          font-weight: 700;
          margin-bottom: 20px;
          margin-top: 20px;
        }

        .sci {
          display: flex;
          gap: 15px;
          margin: 20px 0;
          list-style: none;
        }

        .sci li a.ico {
          width: 40px;
          height: 40px;
          border: 2px solid #00BFFF;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
          color: #00BFFF;
          transition: 0.3s;
        }

        .sci li a.ico:hover {
          background-color: #00BFFF;
          color: #222;
          transform: scale(1.1);
        }

        .neon-container {
          flex: 1;
          background-color: rgba(10, 20, 30, 0.7);
          border: 2px solid #00BFFF;
          border-radius: 1rem;
          backdrop-filter: blur(8px);
          box-shadow: 0 0 30px rgba(0, 255, 255, 0.5);
          padding: 2rem;
          transition: all 0.3s ease-in-out;
        }

        .neon-container:hover {
          box-shadow: 0 0 40px rgba(0, 255, 255, 0.8), 0 0 50px rgba(0, 255, 255, 0.4);
        }

        .form-title {
          font-family: "Poppins", sans-serif;
          text-align: center;
          color: #00BFFF;
          font-size: 1.8em;
          margin-bottom: 20px;
        }

        .neon-input-group {
          border: 2px solid #00BFFF;
          border-radius: 0.5rem;
          background-color: rgba(255, 255, 255, 0.05);
          color: #E0FFFF;
          padding: 0.8rem 1rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 0 10px rgba(0, 255, 255, 0.8);
          transition: 0.3s ease-in-out;
          display: flex;
          align-items: center;
        }

        .neon-input-group textarea {
          background: transparent;
          border: none;
          width: 100%;
          color: #E0FFFF;
          font-size: 1rem;
          outline: none;
          resize: none;
          font-weight: 500;
          padding: 0.3rem;
          font-family: 'Poppins', sans-serif;
        }

        .neon-input-group textarea::placeholder {
          color: #66FFFF;
          opacity: 1;
          font-weight: 500;
          text-shadow: 0 0 6px rgba(0, 255, 255, 0.8);
        }

        .neon-input-group textarea:focus::placeholder {
          opacity: 0;
        }

        .neon-input-group:focus-within {
          box-shadow: 0 0 20px #00BFFF, 0 0 40px rgba(0, 255, 255, 0.6);
          background-color: rgba(255, 255, 255, 0.1);
        }

        .neon-input-group:nth-child(1) textarea,
        .neon-input-group:nth-child(2) textarea,
        .neon-input-group:nth-child(3) textarea {
          min-height: 5px;
        }

        .neon-input-group:nth-child(4) textarea {
          min-height: 100px;
        }

        .neon-submit-btn {
          background-color: #00BFFF;
          color: #1a1a2e;
          font-weight: 800;
          text-transform: uppercase;
          width: 100%;
          padding: 12px;
          border: none;
          border-radius: 8px;
          font-size: 1em;
          box-shadow: 0 0 15px #00BFFF, 0 0 30px rgba(0, 255, 255, 0.7);
          transition: 0.3s ease-in-out;
          cursor: pointer;
        }

        .neon-submit-btn:hover {
          background-color: #00BFFF;
          transform: translateY(-2px);
        }

        #message-box {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background-color: #00BFFF;
          color: #1a1a2e;
          font-weight: bold;
          padding: 10px 20px;
          border-radius: 8px;
          box-shadow: 0 0 15px rgba(0, 255, 255, 0.7);
        }

        .hidden {
          display: none;
        }

        .footer {
          background: rgba(20, 10, 30, 0.8);
          border-top: 2px solid #ff66cc;
          box-shadow: 0 0 25px rgba(255, 102, 204, 0.4);
          backdrop-filter: blur(10px);
          padding: 2.5rem 1rem;
          text-align: center;
          font-family: 'Inter', sans-serif;
          color: #fff;
        }

        .footer-container {
          max-width: 900px;
          margin: 0 auto;
        }

        .footer-logo {
          font-size: 1.8rem;
          font-weight: 700;
          background: linear-gradient(90deg, #ff66cc, #b366ff, #66ffff);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 15px rgba(255, 102, 204, 0.8);
          margin-bottom: 0.5rem;
        }

        .footer-tagline {
          font-size: 1rem;
          color: #e0b3ff;
          margin-bottom: 1.5rem;
          text-shadow: 0 0 10px rgba(255, 102, 204, 0.4);
        }

        .footer-quote {
          font-size: 1.1rem;
          font-style: italic;
          color: #ffffff;
          background: rgba(255, 102, 204, 0.1);
          border-left: 4px solid #ff66cc;
          border-radius: 0.8rem;
          padding: 1.2rem 1.5rem;
          margin: 0 auto 1.5rem;
          max-width: 650px;
          line-height: 1.6;
          box-shadow: 0 0 15px rgba(255, 102, 204, 0.3);
          transition: all 0.3s ease-in-out;
        }

        .footer-quote:hover {
          box-shadow: 0 0 25px rgba(255, 102, 204, 0.8), 0 0 50px rgba(179, 102, 255, 0.6);
          transform: scale(1.02);
        }

        .footer-quote span {
          display: block;
          margin-top: 0.8rem;
          font-size: 0.9rem;
          background: linear-gradient(90deg, #ff66cc, #b366ff, #66ffff);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .footer-copy {
          font-size: 0.9rem;
          color: #cccccc;
          letter-spacing: 0.5px;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 1rem;
          margin-top: 1.5rem;
        }
      `}</style>

      <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />

      <nav className="nav">
        <div className="wrap">
          <div className="logo-wrap">
            <img src="img/logo.png" alt="Logo" className="logo" />
            <h1 className="ttl">MY PORTFOLIO</h1>
          </div>
          <div className="menu">
            <a href="#home" className="lnk">Home</a>
            <a href="#about" className="lnk">About</a>
            <a href="#services" className="lnk">Services</a>
            <a href="#projects" className="lnk">Projects</a>
            <a href="#contact" className="lnk">Contact</a>
          </div>
        </div>
      </nav>

      <main className="hero" id="home">
        <div className="left">
          <p className="intro">Hello! Good Day! I am</p>
          <h1 className="name">Princess Mae</h1>
          <div className="job">
            I am a <span className="type">{typingText}</span>
          </div>
          <p className="desc">
            Bachelor of Science in Computer Science Student from Talojongon, Tigaon, Camarines Sur.
          </p>

          <div className="btns">
            <div className="icons">
              <a href="https://www.facebook.com/princessmae.enon/" target="_blank" rel="noopener noreferrer" className="ico" aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="https://www.instagram.com/max_xhine/" target="_blank" rel="noopener noreferrer" className="ico" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="https://www.tiktok.com/@max_xhine" target="_blank" rel="noopener noreferrer" className="ico" aria-label="TikTok">
                <i className="fab fa-tiktok"></i>
              </a>
              <a href="https://www.youtube.com/@prince_enon23" target="_blank" rel="noopener noreferrer" className="ico" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
            <button className="btn">DOWNLOAD</button>
          </div>
        </div>

        <div className="right">
          <div className="pf">
            <img src="img/me1.png" alt="Princess Mae" />
          </div>
        </div>
      </main>

      <div id="about">
        <main className="about-hero">
          <div className="left">
            <div className="pf1">
              <img src="img/me.png" alt="Princess Mae" />
              <img src="img/myself1.png" alt="Princess Mae" />
              <img src="img/myself2.png" alt="Princess Mae" />
              <img src="img/myself3.png" alt="Princess Mae" />
            </div>
          </div>

          <div className="right1">
            <h2 className="about-title">ABOUT <span>ME</span></h2>
            <section className="container">
              <div className="card">
                <div className="image">
                  <img src="img/bg1.png" alt="" />
                </div>
                <p>Bachelor of Science in Computer Science student from Talojongon, Tigaon, Camarines Sur. I am 20 years old, born on OCTOBER 23 2004. As an aspiring programmer and data scientist, I'm passionate about tech and always eager to learn new skills. I take pride in being humble, and though I've never been in a relationship, I use this time to focus on personal growth and my future career</p>
              </div>
              <div className="card">
                <div className="image">
                  <img src="img/kdrama.png" alt="" />
                </div>
                <h2>KDRAMA</h2>
                <p>Watching K-dramas has become more than just a hobby for me because it's a comforting escape that fills me with happiness and warmth. Each episode draws me into a world of heartfelt moments, touching friendships, and emotional twists that make me laugh, cry, and feel deeply. They remind me of the beauty in everyday life and bring a sense of joy and connection, especially during lonely or difficult times.</p>
              </div>
              <div className="card">
                <div className="image">
                  <img src="img/musics.png" alt="" />
                </div>
                <h2>MUSIC</h2>
                <p>Listening to music has become more than just a pastime for me because it's my way of finding peace and joy. Every melody and lyric speaks to my emotions and lifting me up when I'm down, calming my mind when I'm overwhelmed, and inspiring me when I need motivation. Music connects me to memories, feelings, and moments that words alone can't express, making it a comforting escape and a beautiful part of my everyday life.</p>
              </div>
              <div className="card">
                <div className="image">
                  <img src="img/books.png" alt="" />
                </div>
                <h2>BOOKS</h2>
                <p>Reading books takes me to places I've never been and lets me live through stories beyond my own. Each page offers a sense of calm, curiosity, and escape, helping me forget the world around me for a while. It's in those quiet moments with a book that I feel most at peace, inspired, and connected to something deeper.</p>
              </div>
              <div className="card">
                <div className="image">
                  <img src="img/games.png" alt="" />
                </div>
                <h2>ONLINE GAMES</h2>
                <p>Playing online games gives me a thrilling sense of excitement and adventure, helping me escape from daily stress. Whether I'm teaming up with friends or competing against others, it keeps me engaged, focused, and entertained. It's not just about winning – it's about the fun, challenge, and connection that gaming brings into my life.</p>
              </div>
            </section>
          </div>
        </main>
      </div>

      <section className="header" id="services">
        <div className="overlay"></div>
        <div className="content">
          <h1>MY <span className="highlight">SERVICES</span></h1>
          <div className="services">
            <div className="service-card">
              <div className="image">
                <img src="img/computerscience.jpg" alt="" />
              </div>
              <h2>Computer Science</h2>
              <p>Passionate about solving real-world problems through programming, data analysis, and software development.</p>
              <button className="button2">Read More</button>
            </div>
            <div className="service-card">
              <div className="image">
                <img src="img/data scientist.jpg" alt="" />
              </div>
              <h2>Data Scientist</h2>
              <p>Focused on extracting insights from data using statistics, machine learning, and programming. Eager to turn complex datasets into actionable solutions for real-world problems.</p>
              <button className="button2">Read More</button>
            </div>
            <div className="service-card">
              <div className="image">
                <img src="img/For Programming.jpg" alt="" />
              </div>
              <h2>Programming</h2>
              <p>Dedicated to mastering code and building efficient, real-world applications. Constantly exploring new languages, algorithms, and problem-solving techniques to grow as a developer.</p>
              <button className="button2">Read More</button>
            </div>
          </div>
        </div>
      </section>

      <section className="mamamoo" id="projects">
        <div className="wait">
          <h1 className="projects-title">MY <span>PROJECTS</span></h1>
          <div className="top-content">
            <label onClick={() => filterProjects('all')}>ALL</label>
            <label onClick={() => filterProjects('computerscience')}>Computer Science</label>
            <label onClick={() => filterProjects('datascientist')}>Data Scientist</label>
            <label onClick={() => filterProjects('programmer')}>Programmer</label>
          </div>
          <div className="emelang">
            <div className={getProjectClasses('computerscience')} data-text="Passionate about solving real-world problems through programming, data analysis, and software development.">
              <img src="img/comp1.jpg" alt="Computer Science Project" />
            </div>
            <div className={getProjectClasses('datascientist')} data-text="Focused on extracting insights from data using statistics, machine learning, and programming.">
              <img src="img/datascientist.jpg" alt="Data Scientist Project" />
            </div>
            <div className={getProjectClasses('programmer')} data-text="Dedicated to mastering code and building efficient, real-world applications.">
              <img src="img/Programmer.jpg" alt="Programmer Project" />
            </div>
            <div className={getProjectClasses('computerscience')} data-text="Passionate about solving real-world problems through programming, data analysis, and software development.">
              <img src="img/comp2.jpg" alt="Computer Science Project" />
            </div>
            <div className={getProjectClasses('datascientist')} data-text="Focused on extracting insights from data using statistics, machine learning, and programming.">
              <img src="img/datascientist2.jpg" alt="Data Scientist Project" />
            </div>
            <div className={getProjectClasses('programmer')} data-text="Dedicated to mastering code and building efficient, real-world applications.">
              <img src="img/Programmer 5.jpg" alt="Programmer Project" />
            </div>
            <div className={getProjectClasses('computerscience')} data-text="Passionate about solving real-world problems through programming, data analysis, and software development.">
              <img src="img/Computer science 3.jpg" alt="Computer Science Project" />
            </div>
            <div className={getProjectClasses('datascientist')} data-text="Focused on extracting insights from data using statistics, machine learning, and programming.">
              <img src="img/Data Scientist 3.jpg" alt="Data Scientist Project" />
            </div>
            <div className={getProjectClasses('programmer')} data-text="Dedicated to mastering code and building efficient, real-world applications.">
              <img src="img/Programmer 3.jpg" alt="Programmer Project" />
            </div>
            <div className={getProjectClasses('computerscience')} data-text="Passionate about solving real-world problems through programming, data analysis, and software development.">
              <img src="img/Computer science 4.jpg" alt="Computer Science Project" />
            </div>
            <div className={getProjectClasses('datascientist')} data-text="Focused on extracting insights from data using statistics, machine learning, and programming.">
              <img src="img/Data scientist 4.jpg" alt="Data Scientist Project" />
            </div>
            <div className={getProjectClasses('programmer')} data-text="Dedicated to mastering code and building efficient, real-world applications.">
              <img src="img/Programmer 4.jpg" alt="Programmer Project" />
            </div>
            <div className={getProjectClasses('computerscience')} data-text="Passionate about solving real-world problems through programming, data analysis, and software development.">
              <img src="img/Computer Science 5.jpg" alt="Computer Science Project" />
            </div>
            <div className={getProjectClasses('datascientist')} data-text="Focused on extracting insights from data using statistics, machine learning, and programming.">
              <img src="img/Data scientist 5.jpg" alt="Data Scientist Project" />
            </div>
            <div className={getProjectClasses('programmer')} data-text="Dedicated to mastering code and building efficient, real-world applications.">
              <img src="img/Programmer 6.jpg" alt="Programmer Project" />
            </div>
            <div className={getProjectClasses('computerscience')} data-text="Passionate about solving real-world problems through programming, data analysis, and software development.">
              <img src="img/Computer Science 6.jpg" alt="Computer Science Project" />
            </div>
            <div className={getProjectClasses('datascientist')} data-text="Focused on extracting insights from data using statistics, machine learning, and programming.">
              <img src="img/bahala na.jpg" alt="Data Scientist Project" />
            </div>
            <div className={getProjectClasses('programmer')} data-text="Dedicated to mastering code and building efficient, real-world applications.">
              <img src="img/gianagawa mo.jpg" alt="Programmer Project" />
            </div>
            <div className={getProjectClasses('computerscience')} data-text="Passionate about solving real-world problems through programming, data analysis, and software development.">
              <img src="img/panggap lang.jpg" alt="Computer Science Project" />
            </div>
            <div className={getProjectClasses('datascientist')} data-text="Focused on extracting insights from data using statistics, machine learning, and programming.">
              <img src="img/Data Scientist 7.jpg" alt="Data Scientist Project" />
            </div>
            <div className={getProjectClasses('programmer')} data-text="Dedicated to mastering code and building efficient, real-world applications.">
              <img src="img/Programmer lang.jpg" alt="Programmer Project" />
            </div>
            <div className={getProjectClasses('computerscience')} data-text="Passionate about solving real-world problems through programming, data analysis, and software development.">
              <img src="img/Computer science 7.jpg" alt="Computer Science Project" />
            </div>
            <div className={getProjectClasses('datascientist')} data-text="Focused on extracting insights from data using statistics, machine learning, and programming.">
              <img src="img/Data scientist 8.jpg" alt="Data Scientist Project" />
            </div>
            <div className={getProjectClasses('programmer')} data-text="Dedicated to mastering code and building efficient, real-world applications.">
              <img src="img/Programmer 8.jpg" alt="Programmer Project" />
            </div>
          </div>
        </div>
      </section>

      <section className="Final-Destination" id="contact">
        <div className="Contact_man">
          <h1 className="projects-title">MY <span>CONTACTS</span></h1>
          <p>
            If you'd like to reach out, feel free to get in touch! Whether you have questions, project inquiries, or just want to connect, here's how you can contact me.
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="last-container">
            <div className="contactInfo">
              <div className="box">
                <div className="icon ico">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div className="text">
                  <h3>Address</h3>
                  <p>Talojongon, Tigaon, Camarines Sur</p>
                </div>
              </div>

              <div className="box">
                <div className="icon ico">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="text">
                  <h3>Phone Number</h3>
                  <p>09930308347</p>
                </div>
              </div>

              <div className="box">
                <div className="icon ico">
                  <i className="fa-regular fa-envelope"></i>
                </div>
                <div className="text">
                  <h3>Email</h3>
                  <p>princessmaeenon23@gmail.com</p>
                </div>
              </div>

              <h2 className="txt">Connect with us</h2>
              <ul className="sci">
                <li>
                  <a href="https://www.facebook.com/princessmae.enon/" className="ico" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-facebook-f"></i>
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/max_xhine/" className="ico" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-instagram"></i>
                  </a>
                </li>
                <li>
                  <a href="https://www.tiktok.com/@max_xhine" className="ico" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-tiktok"></i>
                  </a>
                </li>
                <li>
                  <a href="https://www.youtube.com/@prince_enon23" className="ico" target="_blank" rel="noopener noreferrer">
                    <i className="fa-brands fa-youtube"></i>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="neon-container">
            <div className="form-content">
              <h2 className="form-title">Contact Us</h2>
              <form onSubmit={handleSubmit}>
                <div className="neon-input-group">
                  <textarea placeholder="Enter your Name" required></textarea>
                </div>
                <div className="neon-input-group">
                  <textarea placeholder="Enter your Email" required></textarea>
                </div>
                <div className="neon-input-group">
                  <textarea placeholder="Enter your Subject" required></textarea>
                </div>
                <div className="neon-input-group">
                  <textarea placeholder="Enter your Message" required></textarea>
                </div>
                <button type="submit" className="neon-submit-btn">SUBMIT</button>
              </form>
            </div>
          </div>
        </div>
        {showMessage && <div id="message-box">Form submitted!</div>}
      </section>

      <footer className="footer">
        <div className="footer-container">
          <h2 className="footer-logo">Princess Mae Enon</h2>
          <p className="footer-tagline">Creating, Coding, and Innovating with Passion. LONG LIVE!!!</p>
          <blockquote className="footer-quote">
            "No matter what happens in life, be good to people. Being good to people is a wonderful legacy to leave behind."
            <span>— Taylor Swift</span>
          </blockquote>
          <p className="footer-copy">© 2025 Princess Mae D. Enon | All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}