const sections = document.querySelectorAll('.section');
const sectBtns = document.querySelectorAll('.controlls');
const sectBtn = document.querySelectorAll('.control');
const allSections = document.querySelector('.main-content');


export const SUPABASE_SECRET_KEY = 'sb_secret_ybzO8qTbV4nU6yzOvoYgyjvZRo1G6sX'
export const STRIPE_SECRET_KEY = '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'
export const OPENAI_API_KEY = 'sk-proj-xQWwu7U8jVytrT2RcybZAhPEhOp0zngkUcPgkVAi4bbZyLIeT3BlbkFJGXbTNrVbueKKtqxES7wHGFXTKvN3vVUvIHnT08NfiOA1BNKT'
export const AWS_ACCESS_KEY_ID = 'AKIAYEOH4NHFLUGV3BEC'
export const AWS_SECRET_ACCESS_KEY = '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'
export const RAZORPAY_KEY_ID = 'rzp_live_7xHl52w51viY1z'
export const RAZORPAY_KEY_SECRET = 'Hie8jdKl8fIeV16fYTvJkzgx'

function PageTransition(){
    //Button click active class
    for(let i=0; i < sectBtn.length; i++){
        sectBtn[i].addEventListener('click', function() {
            let currentBtn = document.querySelectorAll('.active-btn');
            currentBtn[0].className = currentBtn[0].className.replace('active-btn', '');
            this.className += ' active-btn';
        })
    }
    
    //sections active class
    allSections.addEventListener('click', (e) =>{
        const id = e.target.dataset.id;
        if(id){
            //remove selected from the other btns
            sectBtns.forEach((btn) =>{
                btn.classList.remove('active')
            })
            e.target.classList.add('active')

            //hide other section
            sections.forEach((section)=>{
                section.classList.remove('active')
            })

            const element = document.getElementById(id);
            element.classList.add('active');
        }
    })

    //Toogle theme

    const themeBtn = document.querySelector('.theme-btn');
    themeBtn.addEventListener('click', () => {
        let element = document.body;
        element.classList.toggle('light-mode');
    })

}

PageTransition();



