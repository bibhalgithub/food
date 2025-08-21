import React, { useState } from 'react'
import foodRecipe from '../assets/foodRecipe.png'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import RecipeItems from '../components/RecipeItems'
import { useNavigate } from 'react-router-dom'
import Modal from '../components/Modal'
import InputForm from '../components/InputForm'

export default function Home() {
    const navigate = useNavigate()
    const [isOpen, setIsOpen] = useState(false)

    const addRecipe = () => {
        let token = localStorage.getItem("token")
        if (token)
            navigate("/addRecipe")
        else {
            setIsOpen(true)
        }
    }

    return (
        <>
            <section className="home flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-12 bg-gradient-to-r from-green-50 via-white to-green-100">
                
                <div className="left max-w-xl text-center md:text-left space-y-6">
                    <h1 className="text-4xl md:text-5xl font-bold text-green-800 leading-tight">
                        Food Recipe
                    </h1>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                        Discover and share amazing recipes made with love. Cooking is not just
                        about ingredients, it’s about passion and creativity in every bite.
                    </p>
                    <button
                        onClick={addRecipe}
                        className="px-6 py-3 rounded-2xl bg-green-600 text-white font-semibold shadow-md hover:bg-green-700 hover:scale-105 transition-all duration-300"
                    >
                        Share your recipe
                    </button>
                </div>

                
                <div className="right mt-10 md:mt-0">
                    <img
                        src={foodRecipe}
                        alt="Food Recipe"
                        className="w-72 md:w-96 rounded-3xl shadow-lg hover:scale-105 transition-transform duration-300"
                    />
                </div>
            </section>

            
            <div className="bg">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1440 320"
                >
                    <path
                        fill="#a7f3d0"
                        fillOpacity="1"
                        d="M0,64L40,69.3C80,75,160,85,240,112C320,139,400,181,480,176C560,171,640,117,720,122.7C800,128,880,192,960,213.3C1040,235,1120,213,1200,208C1280,203,1360,213,1400,218.7L1440,224L1440,0L1400,0C1360,0,1280,0,1200,0C1120,0,1040,0,960,0C880,0,800,0,720,0C640,0,560,0,480,0C400,0,320,0,240,0C160,0,80,0,40,0L0,0Z"
                    ></path>
                </svg>
            </div>

            
            {isOpen && (
                <Modal onClose={() => setIsOpen(false)}>
                    <InputForm setIsOpen={() => setIsOpen(false)} />
                </Modal>
            )}

            
            <div className="recipe px-6 md:px-12 py-12 bg-gray-50">
                <h2 className="text-2xl font-bold text-center text-green-700 mb-8">Latest Recipes</h2>
                <RecipeItems />
            </div>
        </>
    )
}
