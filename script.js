let selectedFiles=[];//khali array


document.addEventListener('DOMContentLoaded',function(){
  const image=document.getElementById('image');
  const form=document.querySelector('form');

  image.multiple=true;

  //preview dikhega image ka 
  const preview=document.createElement('div');
  preview.id='preview';
  preview.style.marginTop = '10px';
  image.after(preview);// isse jo div banaya image ka woh input ke bad dom me add ho jayega

  image.addEventListener('change',function(){
    selectedFiles=Array.from(this.files); //jo list select kiya usko array me convert kar diya
    showPreview();
  })

  function showPreview(){
    preview.innerHTML=''; //preview clear karega jisse purana images show na ho 

    selectedFiles.forEach(file=>{
      const img=document.createElement('img');
      img.src=URL.createObjectURL(file);
      img.style.cssText=`width:100px;
                        height:100px;
                        margin:10px;
                        border:1px solid #fff`;
      preview.appendChild(img);
    });
    const count=selectedFiles.length;
    console.log(count);
    const countText=document.createElement('p');
    countText.textContent = `${count} images selected (minimum 3 required)`;//image count dikhayega aur kitne images upload karne bache hai 
    console.log(count);
    countText.style.color=count>=3?'green':'red';
    preview.appendChild(countText);
  }

  form.addEventListener('submit',function(e){
    e.preventDefault();
    const imageCount=selectedFiles.length;
    console.log(imageCount);

    //images sare hai  ki nhi
    if (imageCount==0){
      alert('Please Upload at least 3 images');
      console.log("image count 0 hai");
      return;
    }
    else if(imageCount==1){
      alert('Please Upload 2 more images');
      console.log("image count 1 hai");
      return;
    }
    else if(imageCount==2){
      alert('Please upload 1 more image');
      console.log("image count 2 hai");
      return;
    }
    

    //sare input feilds filled hai ki nhi
    if(!document.getElementById('name').value){
      alert('Enter Your name');
      return;
    }
    if(!document.getElementById('email').value){
      alert('Enter Your email');
      return;
    }
    if(!document.getElementById('phone').value){
      alert('Enter Your phone');
      return;
    }

    alert("Form submitted");
    form.reset();
    selectedFiles = []; //array clear hoga
    showPreview(); //cleared preview

  });

});