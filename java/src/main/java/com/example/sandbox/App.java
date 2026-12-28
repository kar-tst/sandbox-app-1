package com.example.sandbox;

import com.google.common.base.Joiner;
import org.apache.commons.lang3.StringUtils;

public class App {
    public static String greet(String name) {
        return Joiner.on(", ").join("Hello", StringUtils.capitalize(name));
    }

    public static void main(String[] args) {
        System.out.println(greet("world"));
    }
}
