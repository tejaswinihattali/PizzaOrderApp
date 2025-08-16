angular.module('pizzaApp', [])
.controller('PizzaCtrl', function($scope) {
    // Application steps
    $scope.currentStep = 1;
    
    // Pizza menu
    $scope.pizzas = [
        {
            name: "Margherita",
            description: "Classic tomato sauce, mozzarella, and basil",
            basePrice: 8.99
        },
        {
            name: "Pepperoni",
            description: "Tomato sauce, mozzarella, and spicy pepperoni",
            basePrice: 10.99
        },
        {
            name: "Vegetarian",
            description: "Tomato sauce, mozzarella, and fresh vegetables",
            basePrice: 9.99
        }
    ];
    
    // Size options
    $scope.sizes = [
        { name: "Small", price: 0 },
        { name: "Medium", price: 2 },
        { name: "Large", price: 4 }
    ];
    
    // Topping options
    $scope.toppings = [
        "Mushrooms",
        "Olives",
        "Onions",
        "Peppers",
        "Sausage",
        "Bacon",
        "Extra Cheese"
    ];
    
    // Selected items
    $scope.selectedPizza = null;
    $scope.selectedSize = $scope.sizes[1]; // Default to Medium
    $scope.selectedToppings = [];
    $scope.customer = {
        name: "",
        address: "",
        phone: ""
    };
    
    // Navigation functions
    $scope.nextStep = function() {
        $scope.currentStep++;
    };
    
    $scope.prevStep = function() {
        $scope.currentStep--;
    };
    
    // Pizza selection
    $scope.selectPizza = function(pizza) {
        $scope.selectedPizza = pizza;
    };
    
    // Size selection
    $scope.selectSize = function(size) {
        $scope.selectedSize = size;
    };
    
    // Topping selection
    $scope.toggleTopping = function(topping) {
        var index = $scope.selectedToppings.indexOf(topping);
        if (index > -1) {
            $scope.selectedToppings.splice(index, 1);
        } else {
            $scope.selectedToppings.push(topping);
        }
    };
    
    $scope.isToppingSelected = function(topping) {
        return $scope.selectedToppings.indexOf(topping) > -1;
    };
    
    // Calculate total price
    $scope.calculateTotal = function() {
        if (!$scope.selectedPizza) return 0;
        
        var total = $scope.selectedPizza.basePrice + $scope.selectedSize.price;
        total += $scope.selectedToppings.length * 1; // $1 per topping
        
        return total.toFixed(2);
    };
    
    // Place order
    $scope.placeOrder = function() {
        // In a real app, you would send this to a server
        $scope.nextStep();
    };
    
    // Reset for new order
    $scope.resetOrder = function() {
        $scope.currentStep = 1;
        $scope.selectedPizza = null;
        $scope.selectedSize = $scope.sizes[1];
        $scope.selectedToppings = [];
        $scope.customer = {
            name: "",
            address: "",
            phone: ""
        };
    };
});